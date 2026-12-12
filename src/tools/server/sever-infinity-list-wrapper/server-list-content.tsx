import "server-only";

import type {
  SeverInfinityListWrapperProps,
  ServerListFetcherOptions,
} from "./server-list.types.js";

import {
  normalizePage,
  normalizePageSize,
  createListKey,
  getFilterParams,
  resolveHasMore,
  resolveItemKey,
  validateServerListResponse,
} from "./server-list.utils.js";

import {
  getServerRequestManager,
} from "../request-manager/index.js";

import {
  normalizePagination,
} from "../adapters/normalize-pagination.js";

import {
  ServerListAccumulator,
} from "./server-list-accumulator.js";

/* ========================================
   Server list content
   ======================================== */

export async function ServerListContent<TData>({
  endpoint,
  params = {},
  fetcher,
  requestManager,
  access = false,
  serverTag,
  cache,
  revalidate,
  host = "default",
  responseAdapter,

  pageSize: requestedPageSize = 9,
  pageParam = "page",

  getItemKey,
  item,
  header,

  loadingMore,
  noDataMessage,
  endMessage,

  className,
  listClassName,
  itemWrapperClassName,
  keyPrefix,

  resetKey,
  rootMargin = "100px",
  threshold = 0,
  resetOnRefresh = true,
  autoLoad = true,

  loadMoreLabel = "Load more",
  retryLabel = "Retry",
}: SeverInfinityListWrapperProps<TData>) {

  /* ========================================
     Pagination configuration
     ======================================== */

  const page = normalizePage(
    params[pageParam]
  );

  const pageSize = normalizePageSize(
    requestedPageSize
  );

  const filters = getFilterParams(
    params,
    pageParam
  );

  const requestParams = {
    ...filters,
    page: String(page),
  };

  /* ========================================
     Server-side data fetching
     ======================================== */

  async function getListData() {

    /* Optional custom fetcher */

    if (fetcher) {
      const options: ServerListFetcherOptions = {
        endpoint,
        params: requestParams,
        page,
        pageSize,
        access,

        ...(serverTag !== undefined
          ? { serverTag }
          : {}),
      };

      return fetcher(options);
    }

    /* Default Syrax request manager */

    const manager =
      requestManager ??
      getServerRequestManager();

    const response =
      await manager.get<unknown>(
        endpoint,
        {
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
              : serverTag?.length ||
                revalidate !== undefined
                ? { cache: true }
                : {}),

          next: {
            ...(serverTag !== undefined
              ? { tags: serverTag }
              : {}),

            ...(revalidate !== undefined
              ? { revalidate }
              : {}),
          },
        }
      );

    /* Normalize backend pagination */

    const adapter =
      responseAdapter ??
      normalizePagination<TData>;

    return adapter(response.data);
  }

  /* ========================================
     Validate server response
     ======================================== */

  const response =
    validateServerListResponse(
      await getListData()
    );

  const {
    results,
    count,
  } = response;

  const hasMore = resolveHasMore(
    response,
    page,
    pageSize
  );

  const prefix =
    keyPrefix ?? endpoint;

  /* ========================================
     Server-side item rendering
     ======================================== */

  const pageContent = results.map(
    (rowItem, index) => (
      <div
        key={`${prefix}-${String(
          resolveItemKey(
            rowItem,
            getItemKey
          )
        )}`}
        className={itemWrapperClassName}
      >
        {item(
          rowItem,
          (page - 1) * pageSize + index,
          results
        )}
      </div>
    )
  );

  /* ========================================
     List identity
     ======================================== */

  const listKey = createListKey({
    endpoint,
    params,
    pageParam,
    pageSize,
    access,
    host,
    keyPrefix,
    resetKey,
    serverTag,
  });

  /* ========================================
     Render accumulated list
     ======================================== */

  return (
    <div
      className={
        className ??
        "syrax:flex syrax:flex-col"
      }
    >
      {header?.(count)}

      <ServerListAccumulator
        key={listKey}

        renderedPage={{
          page,
          count,
          hasMore,
          itemCount: results.length,
          content: pageContent,
        }}

        pageParam={pageParam}
        rootMargin={rootMargin}
        threshold={threshold}
        resetOnRefresh={resetOnRefresh}
        autoLoad={autoLoad}

        loadMoreLabel={loadMoreLabel}
        retryLabel={retryLabel}

        {...(listClassName !== undefined
          ? { listClassName }
          : {})}

        {...(loadingMore !== undefined
          ? { loadingMore }
          : {})}

        {...(noDataMessage !== undefined
          ? { noDataMessage }
          : {})}

        {...(endMessage !== undefined
          ? { endMessage }
          : {})}
      />
    </div>
  );
}