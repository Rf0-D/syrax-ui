import type {
  PropertyDefinition,
} from "../components/PropertiesTable";

/* ========================================
   Manager configuration
   ======================================== */

export const serverRequestConfigProperties = [
  {
    name: "baseURL",
    type: "string",
    description:
      "Optional default for relative endpoints; falls back to SYRAX_SERVER_BASE_URL.",
  },
  {
    name: "hosts",
    type: "Record<string, string>",
    description:
      "Additional named backend hosts.",
  },
  {
    name: "getAccessToken",
    type: "() => string | null | undefined | Promise<string | null | undefined>",
    description:
      "Retrieves the current access token on the server.",
  },
  {
    name: "getHeaders",
    type: "(context) => HeadersInit | Promise<HeadersInit>",
    description:
      "Provides dynamic headers for each request.",
  },
  {
    name: "getCacheTags",
    type: "(context) => string[]",
    description:
      "Provides additional cache tags for cacheable requests.",
  },
  {
    name: "onUnauthorized",
    type: "() => void | Promise<void>",
    description:
      "Called when an authenticated request returns HTTP 401.",
  },
  {
    name: "onMissingAccessToken",
    type: "() => void | Promise<void>",
    description:
      "Called when authentication is required but no token is available.",
  },
  {
    name: "getErrorMessage",
    type: "(data: unknown, status: number) => string",
    description:
      "Provides a custom HTTP error message.",
  },
  {
    name: "defaultCache",
    type: "RequestCache | boolean",
    description:
      "Default cache policy for public GET requests.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   Request options
   ======================================== */

export const serverRequestOptionsProperties = [
  {
    name: "method",
    type: "GET | POST | PUT | PATCH | DELETE",
    defaultValue: "GET",
    description:
      "HTTP request method.",
  },
  {
    name: "access",
    type: "boolean",
    defaultValue: "false",
    description:
      "Enables authentication using the configured token resolver.",
  },
  {
    name: "host",
    type: "string",
    defaultValue: "default",
    description:
      "Selects a configured host alias or provides an absolute base URL.",
  },
  {
    name: "params",
    type: "ServerRequestParams",
    description:
      "Query parameters appended to the endpoint.",
  },
  {
    name: "headers",
    type: "HeadersInit",
    description:
      "Additional request headers.",
  },
  {
    name: "body",
    type: "unknown",
    description:
      "Request payload. Objects are serialized as JSON.",
  },
  {
    name: "cache",
    type: "RequestCache | boolean",
    description:
      "Controls caching for public GET requests. Authenticated requests and mutations use no-store.",
  },
  {
    name: "next",
    type: "ServerRequestNextConfig",
    description:
      "Next.js cache tags and revalidation options.",
  },
  {
    name: "throwOnError",
    type: "boolean",
    defaultValue: "true",
    description:
      "Throws an HTTP error when the response is unsuccessful.",
  },
  {
    name: "signal",
    type: "AbortSignal",
    description:
      "Allows cancellation of the request.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   Next.js cache options
   ======================================== */

export const serverRequestNextProperties = [
  {
    name: "tags",
    type: "string[]",
    description:
      "Associates cacheable responses with Next.js cache tags.",
  },
  {
    name: "revalidate",
    type: "number | false",
    description:
      "Controls time-based revalidation in seconds.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   HTTP methods
   ======================================== */

export const serverRequestMethods = [
  {
    name: "request",
    type: "(endpoint, options?) => Promise<ServerRequestResponse<TData>>",
    description:
      "Executes a configurable HTTP request.",
  },
  {
    name: "get",
    type: "(endpoint, options?) => Promise<ServerRequestResponse<TData>>",
    description:
      "Retrieves resources from the backend.",
  },
  {
    name: "post",
    type: "(endpoint, body, options?) => Promise<ServerRequestResponse<TData>>",
    description:
      "Creates a new resource.",
  },
  {
    name: "put",
    type: "(endpoint, body, options?) => Promise<ServerRequestResponse<TData>>",
    description:
      "Replaces an existing resource.",
  },
  {
    name: "patch",
    type: "(endpoint, body, options?) => Promise<ServerRequestResponse<TData>>",
    description:
      "Partially updates an existing resource.",
  },
  {
    name: "delete",
    type: "(endpoint, options?) => Promise<ServerRequestResponse<TData>>",
    description:
      "Removes an existing resource.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   Response
   ======================================== */

export const serverRequestResponseProperties = [
  {
    name: "data",
    type: "TData | null",
    description:
      "Parsed response body.",
  },
  {
    name: "code",
    type: "number",
    description:
      "HTTP response status code.",
  },
  {
    name: "ok",
    type: "boolean",
    description:
      "Indicates whether the HTTP request was successful.",
  },
  {
    name: "headers",
    type: "Headers",
    description:
      "Native HTTP response headers.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   Request errors
   ======================================== */

export const serverRequestErrorProperties = [
  {
    name: "name",
    type: "string",
    description:
      "Identifies the request error class.",
  },
  {
    name: "message",
    type: "string",
    description:
      "Human-readable error message.",
  },
  {
    name: "code",
    type: "number",
    description:
      "HTTP status code associated with the error.",
  },
  {
    name: "data",
    type: "unknown",
    description:
      "Original backend error response.",
  },
] as const satisfies readonly PropertyDefinition[];
