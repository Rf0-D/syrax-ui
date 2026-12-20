export type ServerRequestMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE";

export type ServerRequestParams = Record<
  string,
  string | number | boolean |
  readonly string[] | undefined
>;

export type ServerRequestCache =
  | RequestCache
  | boolean;

export interface ServerRequestNextConfig {
  revalidate?: number | false;
  tags?: string[];
}

export interface ServerRequestOptions {
  method?: ServerRequestMethod;

  access?: boolean;

  host?: string;

  params?: ServerRequestParams;

  headers?: HeadersInit;

  body?: unknown;

  cache?: ServerRequestCache;

  next?: ServerRequestNextConfig;

  throwOnError?: boolean;

  signal?: AbortSignal;
}

export interface ServerRequestContext {
  endpoint: string;
  method: ServerRequestMethod;
  host: string;
  access: boolean;
  url: string;
  origin: string;
}

export interface ServerRequestConfig {
  /** Default URL for relative endpoints. Falls back to SYRAX_SERVER_BASE_URL. */
  baseURL?: string;

  hosts?: Record<string, string>;

  getAccessToken?: () =>
    | string
    | null
    | undefined
    | Promise<string | null | undefined>;

  getHeaders?: (
    context: ServerRequestContext
  ) => HeadersInit | Promise<HeadersInit>;

  getCacheTags?: (
    context: ServerRequestContext
  ) => string[];

  onUnauthorized?: () =>
    void | Promise<void>;

  onMissingAccessToken?: () =>
    void | Promise<void>;

  getErrorMessage?: (
    data: unknown,
    status: number
  ) => string;

  defaultCache?: ServerRequestCache;
}

export interface ServerRequestResponse<TData> {
  data: TData | null;
  code: number;
  ok: boolean;
  headers: Headers;
}

export interface ServerRequestManager {
  request<TData>(
    endpoint: string,
    options?: ServerRequestOptions
  ): Promise<ServerRequestResponse<TData>>;

  get<TData>(
    endpoint: string,
    options?: ServerRequestOptions
  ): Promise<ServerRequestResponse<TData>>;

  post<TData>(
    endpoint: string,
    body: unknown,
    options?: ServerRequestOptions
  ): Promise<ServerRequestResponse<TData>>;

  put<TData>(
    endpoint: string,
    body: unknown,
    options?: ServerRequestOptions
  ): Promise<ServerRequestResponse<TData>>;

  patch<TData>(
    endpoint: string,
    body: unknown,
    options?: ServerRequestOptions
  ): Promise<ServerRequestResponse<TData>>;

  delete<TData>(
    endpoint: string,
    options?: ServerRequestOptions
  ): Promise<ServerRequestResponse<TData>>;
}
