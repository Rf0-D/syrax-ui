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

function createRequestURL(
  baseURL: string,
  endpoint: string,
  params?: ServerRequestParams
): URL {
  const base = new URL(baseURL);

  if (
    base.protocol !== "http:" &&
    base.protocol !== "https:"
  ) {
    throw new Error(
      "Invalid server request protocol."
    );
  }

  if (
    !endpoint.startsWith("/") ||
    endpoint.startsWith("//") ||
    endpoint.includes("\\")
  ) {
    throw new Error(
      "Endpoint must be a relative path starting with /."
    );
  }

  const url = new URL(
    endpoint,
    base
  );

  if (url.origin !== base.origin) {
    throw new Error(
      "Requests to unconfigured origins are not allowed."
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
  config: ServerRequestConfig
): ServerRequestManager {
  async function request<TData>(
    endpoint: string,
    options: ServerRequestOptions = {}
  ): Promise<ServerRequestResponse<TData>> {
    const method = options.method ?? "GET";

    const access = options.access ?? false;

    const host = options.host ?? "default";

    const baseURL =
      host === "default"
        ? config.baseURL
        : config.hosts?.[host];

    if (!baseURL) {
      throw new Error(
        `Unknown server request host: ${host}`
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
    };

    const headers = new Headers(
      await config.getHeaders?.(context)
    );

    const customHeaders =
      new Headers(options.headers);

    customHeaders.forEach((value, key) => {
      headers.set(key, value);
    });

    if (!headers.has("Accept")) {
      headers.set(
        "Accept",
        "application/json"
      );
    }

    /* Authentication */

    if (access) {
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

    const cache =
      method !== "GET" || authenticated
        ? "no-store"
        : normalizeCache(
            options.cache ??
            config.defaultCache ??
            (
              options.next?.revalidate === 0
                ? "no-store"
                : options.next?.revalidate !== undefined ||
                  options.next?.tags?.length
                  ? "force-cache"
                  : "no-store"
            )
          );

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

    if (
      cacheable &&
      options.next?.revalidate === 0
    ) {
      throw new Error(
        "force-cache cannot be combined with revalidate: 0."
      );
    }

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

    if (
      access &&
      response.status === 401
    ) {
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