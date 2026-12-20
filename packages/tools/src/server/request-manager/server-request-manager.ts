import "server-only";

import {
  ServerRequestError,
  ServerRequestAuthError,
} from "./server-request.error.js";

import type {
  ServerRequestConfig,
  ServerRequestContext,
  ServerRequestOptions,
  ServerRequestResponse,
  ServerRequestManager,
  ServerRequestCache,
  ServerRequestParams,
} from "./server-request.types.js";

/* ========================================
   Cache normalization
   ======================================== */

function normalizeCache(
  cache: ServerRequestCache
): RequestCache {
  if (cache === true) {
    return "force-cache";
  }

  if (cache === false) {
    return "no-store";
  }

  return cache;
}

/* ========================================
   URL construction
   ======================================== */

function getEnvironmentBaseURL(): string | undefined {
  const runtime = globalThis as typeof globalThis & {
    process?: {
      env?: Record<string, string | undefined>;
    };
  };
  const value = runtime.process?.env?.SYRAX_SERVER_BASE_URL?.trim();
  return value || undefined;
}

function parseHTTPURL(value: string, label: string): URL {
  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error(`${label} must be an absolute HTTP(S) URL.`);
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(`${label} must use the HTTP or HTTPS protocol.`);
  }

  return url;
}

function isAbsoluteURL(value: string): boolean {
  try {
    return Boolean(new URL(value).protocol);
  } catch {
    return false;
  }
}

function joinBaseAndEndpoint(base: URL, endpoint: string): URL {
  const url = new URL(base.toString());
  const basePath = url.pathname.replace(/\/$/, "");
  const endpointPath = endpoint.replace(/^\//, "");
  const endpointURL = new URL(`http://syrax.invalid/${endpointPath}`);

  url.pathname = `${basePath}/${endpointURL.pathname.replace(/^\//, "")}`
    .replace(/\/{2,}/g, "/");
  url.search = endpointURL.search;
  url.hash = "";
  return url;
}

function createRequestURL(
  baseURL: string | undefined,
  endpoint: string,
  params?: ServerRequestParams
): URL {
  let url: URL;

  if (isAbsoluteURL(endpoint)) {
    url = parseHTTPURL(endpoint, "endpoint");
  } else {
    if (
      !endpoint.startsWith("/") ||
      endpoint.startsWith("//") ||
      endpoint.includes("\\")
    ) {
      throw new Error(
        "Relative endpoints must start with a single /."
      );
    }

    if (!baseURL) {
      throw new Error(
        "Syrax cannot resolve the relative endpoint. Pass a host URL, " +
        "call configureServerRequests({ baseURL }), or set " +
        "SYRAX_SERVER_BASE_URL."
      );
    }

    url = joinBaseAndEndpoint(
      parseHTTPURL(baseURL, "host"),
      endpoint
    );
  }

  url.hash = "";

  for (const [key, value] of Object.entries(
    params ?? {}
  )) {
    if (value === undefined) {
      continue;
    }

    url.searchParams.delete(key);

    if (Array.isArray(value)) {
      for (const entry of value) {
        url.searchParams.append(
          key,
          String(entry)
        );
      }

      continue;
    }

    url.searchParams.set(
      key,
      String(value)
    );
  }

  return url;
}

/* ========================================
   Response parsing
   ======================================== */

async function parseResponse(
  response: Response
): Promise<unknown> {
  if (
    response.status === 204 ||
    response.status === 205
  ) {
    return null;
  }

  const contentType =
    response.headers.get("content-type") ?? "";

  const text = await response.text();

  if (!text) {
    return null;
  }

  if (contentType.includes("json")) {
    try {
      return JSON.parse(text);
    } catch {
      if (response.ok) {
        throw new ServerRequestError(
          "Invalid JSON response.",
          response.status
        );
      }

      return text;
    }
  }

  return text;
}

/* ========================================
   Request manager factory
   ======================================== */

export function createServerRequestManager(
  config: ServerRequestConfig = {}
): ServerRequestManager {
  async function request<TData>(
    endpoint: string,
    options: ServerRequestOptions = {}
  ): Promise<ServerRequestResponse<TData>> {
    const method = options.method ?? "GET";

    const access = options.access ?? false;

    const host = options.host ?? "default";

    const baseURL = host === "default"
      ? config.baseURL ?? getEnvironmentBaseURL()
      : isAbsoluteURL(host)
        ? host
        : config.hosts?.[host];

    if (host !== "default" && !baseURL) {
      throw new Error(
        `Unknown server request host alias: ${host}`
      );
    }

    const url = createRequestURL(
      baseURL,
      endpoint,
      options.params
    );

    const context: ServerRequestContext = {
      endpoint,
      method,
      host,
      access,
      url: url.toString(),
      origin: url.origin,
    };

    const configuredOrigins = [
      config.baseURL,
      config.baseURL ? undefined : getEnvironmentBaseURL(),
      ...Object.values(config.hosts ?? {}),
      isAbsoluteURL(host) ? host : undefined,
    ]
      .filter((value): value is string => Boolean(value))
      .map((value) => parseHTTPURL(value, "configured host").origin);

    const credentialsAllowed = configuredOrigins.length === 0 ||
      configuredOrigins.includes(url.origin);

    const headers = new Headers(
      await config.getHeaders?.(context)
    );

    const customHeaders =
      new Headers(options.headers);

    customHeaders.forEach((value, key) => {
      headers.set(key, value);
    });

    if (
      !credentialsAllowed &&
      (headers.has("Authorization") || headers.has("Cookie"))
    ) {
      throw new Error(
        `Syrax refused to attach credentials to the unconfigured origin ${url.origin}. ` +
        "Add it as baseURL, a named host, or an explicit host URL."
      );
    }

    if (!headers.has("Accept")) {
      headers.set(
        "Accept",
        "application/json"
      );
    }

    /* Authentication */

    if (access) {
      if (!credentialsAllowed) {
        throw new Error(
          `Syrax refused to attach credentials to the unconfigured origin ${url.origin}. ` +
          "Add it as baseURL, a named host, or an explicit host URL."
        );
      }

      const token =
        await config.getAccessToken?.();

      if (!token) {
        await config.onMissingAccessToken?.();

        throw new ServerRequestAuthError();
      }

      headers.set(
        "Authorization",
        `Bearer ${token}`
      );
    }

    /* Cache policy */

    const authenticated =
      access ||
      headers.has("Authorization") ||
      headers.has("Cookie");

    const requestedCache = normalizeCache(
      options.cache ??
      config.defaultCache ??
      (options.next?.revalidate !== undefined ||
        options.next?.tags?.length
        ? "force-cache"
        : "no-store")
    );

    const cache = method !== "GET" ||
      authenticated ||
      options.next?.revalidate === 0
        ? "no-store"
        : requestedCache;

    const cacheable =
      method === "GET" &&
      !authenticated &&
      cache === "force-cache";

    const tags = cacheable
      ? Array.from(
          new Set([
            ...(config.getCacheTags?.(context) ?? []),
            ...(options.next?.tags ?? []),
          ])
        )
      : [];

    /* Request configuration */

    const init: RequestInit & {
      next?: {
        tags?: string[];
        revalidate?: number | false;
      };
    } = {
      method,
      headers,
      cache,
      redirect: "error",

      ...(options.signal !== undefined
        ? { signal: options.signal }
        : {}),

      ...(cacheable
        ? {
            next: {
              ...(tags.length
                ? { tags }
                : {}),

              ...(options.next?.revalidate !== undefined
                ? {
                    revalidate:
                      options.next.revalidate,
                  }
                : {}),
            },
          }
        : {}),
    };

    /* Request body */

    if (
      method !== "GET" &&
      options.body !== undefined
    ) {
      if (
        options.body instanceof FormData ||
        options.body instanceof URLSearchParams ||
        options.body instanceof Blob ||
        typeof options.body === "string"
      ) {
        init.body = options.body;
      } else {
        headers.set(
          "Content-Type",
          "application/json"
        );

        init.body = JSON.stringify(
          options.body
        );
      }
    }

    /* Execute request */

    const response = await fetch(
      url.toString(),
      init
    );

    if (authenticated && response.status === 401) {
      await config.onUnauthorized?.();
    }

    const data = await parseResponse(
      response
    );

    if (
      !response.ok &&
      options.throwOnError !== false
    ) {
      const message =
        config.getErrorMessage?.(
          data,
          response.status
        ) ??
        `Server request failed (${response.status}).`;

      throw new ServerRequestError(
        message,
        response.status,
        data
      );
    }

    return {
      data: data as TData | null,
      code: response.status,
      ok: response.ok,
      headers: response.headers,
    };
  }

  return {
    request,

    get<TData>(endpoint: string, options = {}) {
      return request<TData>(endpoint, {
        ...options,
        method: "GET",
      });
    },

    post<TData>(
      endpoint: string,
      body: unknown,
      options = {}
    ) {
      return request<TData>(endpoint, {
        ...options,
        method: "POST",
        body,
      });
    },

    put<TData>(
      endpoint: string,
      body: unknown,
      options = {}
    ) {
      return request<TData>(endpoint, {
        ...options,
        method: "PUT",
        body,
      });
    },

    patch<TData>(
      endpoint: string,
      body: unknown,
      options = {}
    ) {
      return request<TData>(endpoint, {
        ...options,
        method: "PATCH",
        body,
      });
    },

    delete<TData>(
      endpoint: string,
      options = {}
    ) {
      return request<TData>(endpoint, {
        ...options,
        method: "DELETE",
      });
    },
  };
}
