import type { Key } from "react";

import type {
  ServerListParams,
  ServerListResponse,
} from "./server-list.types.js";

/* ========================================
   Page validation
   ======================================== */

export function normalizePage(
  value: string | number | boolean |
    readonly string[] | undefined
): number {
  const raw = Array.isArray(value)
    ? value[0]
    : value;

  const page = Number(raw ?? 1);

  if (
    !Number.isSafeInteger(page) ||
    page < 1
  ) {
    return 1;
  }

  return page;
}

export function normalizePageSize(
  value: number
): number {
  if (
    !Number.isSafeInteger(value) ||
    value < 1
  ) {
    throw new RangeError(
      "pageSize must be a positive integer."
    );
  }

  return value;
}

/* ========================================
   Query parameters
   ======================================== */

export function createServerListSearchParams(
  params: ServerListParams
): URLSearchParams {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) {
      continue;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        searchParams.append(key, String(item));
      }

      continue;
    }

    searchParams.set(key, String(value));
  }

  return searchParams;
}

export function getFilterParams(
  params: ServerListParams,
  pageParam: string
): ServerListParams {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([key, value]) =>
        key !== pageParam &&
        value !== undefined
    )
  );
}

/* ========================================
   List identity
   ======================================== */

interface CreateListKeyOptions {
  endpoint?: string | undefined;

  params: ServerListParams;

  pageParam: string;

  pageSize: number;

  access: boolean;

  host?: string | undefined;

  keyPrefix?: string | undefined;

  resetKey?: string | number | undefined;

  serverTag?: string[] | undefined;
}

export function createListKey({
  endpoint,
  params,
  pageParam,
  pageSize,
  access,
  host,
  keyPrefix,
  resetKey,
  serverTag,
}: CreateListKeyOptions): string {
  const filters = getFilterParams(
    params,
    pageParam
  );

  const entries = Object.entries(filters).sort(
    ([a], [b]) => a.localeCompare(b)
  );

  return JSON.stringify({
    endpoint: endpoint ?? "",
    host: host ?? "default",
    filters: entries,
    pageParam,
    pageSize,
    access,
    keyPrefix,
    resetKey,
    serverTag,
  });
}

/* ========================================
   Item key resolution
   ======================================== */

export function resolveItemKey<TData>(
  item: TData,
  getItemKey?: (item: TData) => Key
): Key {
  if (getItemKey) {
    return getItemKey(item);
  }

  if (
    typeof item === "object" &&
    item !== null &&
    "id" in item
  ) {
    const id = item.id;

    if (
      typeof id === "string" &&
      id.trim().length > 0
    ) {
      return id;
    }

    if (
      typeof id === "number" &&
      Number.isFinite(id)
    ) {
      return id;
    }

    if (typeof id === "bigint") {
      return id.toString();
    }
  }

  throw new Error(
    "Server list item has no valid id. " +
    "Provide a getItemKey function."
  );
}

/* ========================================
   Response validation
   ======================================== */

export function validateServerListResponse<TData>(
  response: ServerListResponse<TData>
): ServerListResponse<TData> {
  if (
    !response ||
    !Array.isArray(response.results)
  ) {
    throw new TypeError(
      "ServerList response must contain a results array."
    );
  }

  if (
    !Number.isSafeInteger(response.count) ||
    response.count < 0
  ) {
    throw new TypeError(
      "ServerList response count must be a non-negative integer."
    );
  }

  if (
    response.hasMore !== undefined &&
    typeof response.hasMore !== "boolean"
  ) {
    throw new TypeError(
      "ServerList hasMore must be a boolean."
    );
  }

  return response;
}

/* ========================================
   Pagination
   ======================================== */

export function resolveHasMore<TData>(
  response: ServerListResponse<TData>,
  page: number,
  pageSize: number
): boolean {
  if (response.results.length === 0) {
    return false;
  }

  return response.hasMore ??
    page < Math.ceil(response.count / pageSize);
}
