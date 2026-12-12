import type {
  Key,
  ReactNode,
} from "react";

import type {
  ServerRequestCache,
  ServerRequestManager,
} from "../request-manager/index.js";

/* ========================================
   Search parameters
   ======================================== */

export type ServerListParams = Record<
  string,
  string | string[] | undefined
>;

/* ========================================
   Response
   ======================================== */

export interface ServerListResponse<TData> {
  results: TData[];
  count: number;
  hasMore?: boolean;
}

/* ========================================
   Response adapter
   ======================================== */

export type ServerListResponseAdapter<TData> = (
  response: unknown
) => ServerListResponse<TData>;

/* ========================================
   Fetcher
   ======================================== */

export interface ServerListFetcherOptions {
  endpoint?: string;

  params: ServerListParams;

  page: number;
  pageSize: number;

  access: boolean;
  serverTag?: string[];
}

export type ServerListFetcher<TData> = (
  options: ServerListFetcherOptions
) => Promise<ServerListResponse<TData>>;

/* ========================================
   Renderer
   ======================================== */

export type ServerListRenderer<TData> = (
  item: TData,
  index: number,
  results: TData[]
) => ReactNode;

/* ========================================
   Public Wrapper properties
   ======================================== */

export interface SeverInfinityListWrapperProps<TData> {
  /* Request configuration */

  endpoint: string;

  params?: ServerListParams;

  access?: boolean;

  host?: string;

  cache?: ServerRequestCache;

  serverTag?: string[];

  revalidate?: number | false;

  requestManager?: ServerRequestManager;

  fetcher?: ServerListFetcher<TData>;

  responseAdapter?: ServerListResponseAdapter<TData>;

  /* Pagination */

  pageSize?: number;

  pageParam?: string;

  /* Rendering */

  getItemKey?: (item: TData) => Key;

  item: ServerListRenderer<TData>;

  header?: (count: number) => ReactNode;

  /* Loading and messages */

  fallback?: ReactNode;

  loadingMore?: ReactNode;

  noDataMessage?: ReactNode;

  endMessage?: ReactNode;

  /* Styles */

  className?: string;

  listClassName?: string;

  itemWrapperClassName?: string;

  keyPrefix?: string;

  /* Intersection observer */

  rootMargin?: string;

  threshold?: number;

  autoLoad?: boolean;

  /* Reset and invalidation */

  resetOnRefresh?: boolean;

  resetKey?: string | number;

  /* Labels */

  loadMoreLabel?: string;

  retryLabel?: string;
}

/* ========================================
   Internal rendered page
   ======================================== */

export interface ServerListRenderedPage {
  page: number;

  count: number;

  hasMore: boolean;

  itemCount: number;

  content: ReactNode;
}