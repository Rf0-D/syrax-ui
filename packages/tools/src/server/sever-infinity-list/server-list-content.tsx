import "server-only";

import type {
  SeverInfinityListProps,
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
  ServerListAccumulator,
} from "./server-list-accumulator.js";

import {
  getServerListData,
} from "./server-list-data.js";

/* ========================================
   Server list content
   ======================================== */

export async function ServerListContent<TData>({
  endpoint,
  params = {},
  fetcher,
  requestManager,
  getAccessToken,
  getHeaders,
  getCacheTags,
  onUnauthorized,
  onMissingAccessToken,
  getErrorMessage,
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
}: SeverInfinityListProps<TData>) {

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

  /* ========================================
     Server-side data fetching
     ======================================== */

  /* ========================================
     Validate server response
     ======================================== */

  const response =
    validateServerListResponse(
      await getServerListData({
        endpoint,
        filters,
        page,
        pageSize,
        pageParam,
        access,
        host,
        ...(fetcher !== undefined ? { fetcher } : {}),
        ...(requestManager !== undefined ? { requestManager } : {}),
        ...(serverTag !== undefined ? { serverTag } : {}),
        ...(cache !== undefined ? { cache } : {}),
        ...(revalidate !== undefined ? { revalidate } : {}),
        ...(responseAdapter !== undefined ? { responseAdapter } : {}),
        ...(getAccessToken !== undefined ? { getAccessToken } : {}),
        ...(getHeaders !== undefined ? { getHeaders } : {}),
        ...(getCacheTags !== undefined ? { getCacheTags } : {}),
        ...(onUnauthorized !== undefined ? { onUnauthorized } : {}),
        ...(onMissingAccessToken !== undefined ? { onMissingAccessToken } : {}),
        ...(getErrorMessage !== undefined ? { getErrorMessage } : {}),
      })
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
        "syrax-tools-list"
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
