import "server-only";

import type {
  SeverInfinityListProps,
  ServerListFetcherOptions,
  ServerListParams,
  ServerListResponse,
} from "./server-list.types.js";

import {
  createServerRequestManager,
  getServerRequestConfig,
  getServerRequestManager,
} from "../request-manager/index.js";

import type {
  ServerRequestConfig,
} from "../request-manager/index.js";

import {
  normalizePagination,
} from "../adapters/normalize-pagination.js";

type RequestProps<TData> = Pick<
  SeverInfinityListProps<TData>,
  | "endpoint"
  | "fetcher"
  | "requestManager"
  | "access"
  | "serverTag"
  | "cache"
  | "revalidate"
  | "host"
  | "responseAdapter"
  | "getAccessToken"
  | "getHeaders"
  | "getCacheTags"
  | "onUnauthorized"
  | "onMissingAccessToken"
  | "getErrorMessage"
>;

export interface ServerListDataOptions<TData>
  extends RequestProps<TData> {
  filters: ServerListParams;
  page: number;
  pageSize: number;
  pageParam: string;
}

export async function getServerListData<TData>({
  endpoint,
  filters,
  page,
  pageSize,
  pageParam,
  fetcher,
  requestManager,
  access = false,
  serverTag,
  cache,
  revalidate,
  host = "default",
  responseAdapter,
  getAccessToken,
  getHeaders,
  getCacheTags,
  onUnauthorized,
  onMissingAccessToken,
  getErrorMessage,
}: ServerListDataOptions<TData>): Promise<ServerListResponse<TData>> {
  const requestParams: ServerListParams = {
    ...filters,
    [pageParam]: String(page),
  };

  if (fetcher) {
    const options: ServerListFetcherOptions = {
      endpoint,
      params: requestParams,
      page,
      pageSize,
      access,
      ...(serverTag !== undefined ? { serverTag } : {}),
    };

    return fetcher(options);
  }

  const hasLocalRequestConfig = Boolean(
    getAccessToken ||
    getHeaders ||
    getCacheTags ||
    onUnauthorized ||
    onMissingAccessToken ||
    getErrorMessage
  );

  let manager = requestManager;

  if (!manager && hasLocalRequestConfig) {
    const shared = getServerRequestConfig();
    const localBaseURL = /^https?:\/\//i.test(host)
      ? host
      : /^https?:\/\//i.test(endpoint)
        ? new URL(endpoint).origin
        : shared?.baseURL;

    const localConfig: ServerRequestConfig = {
      ...shared,
      ...(localBaseURL !== undefined ? { baseURL: localBaseURL } : {}),
      ...(getAccessToken !== undefined ? { getAccessToken } : {}),
      ...(getHeaders !== undefined ? { getHeaders } : {}),
      ...(getCacheTags !== undefined ? { getCacheTags } : {}),
      ...(onUnauthorized !== undefined ? { onUnauthorized } : {}),
      ...(onMissingAccessToken !== undefined ? { onMissingAccessToken } : {}),
      ...(getErrorMessage !== undefined ? { getErrorMessage } : {}),
    };

    manager = createServerRequestManager(localConfig);
  }

  manager ??= getServerRequestManager();

  const response = await manager.get<unknown>(endpoint, {
    access,
    host,
    throwOnError: true,
    params: {
      ...requestParams,
      page_size: pageSize,
    },
    ...(cache !== undefined
      ? { cache }
      : revalidate === 0
        ? { cache: false }
        : serverTag?.length || revalidate !== undefined
          ? { cache: true }
          : {}),
    next: {
      ...(serverTag !== undefined ? { tags: serverTag } : {}),
      ...(revalidate !== undefined ? { revalidate } : {}),
    },
  });

  const adapter = responseAdapter ?? normalizePagination<TData>;
  return adapter(response.data);
}
