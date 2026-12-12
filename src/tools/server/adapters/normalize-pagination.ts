import type {
  ServerListResponse,
} from "../sever-infinity-list-wrapper/server-list.types.js";

/* ========================================
   Automatic pagination adapter
   ======================================== */

export function normalizePagination<TData>(
  response: unknown
): ServerListResponse<TData> {
  if (
    typeof response !== "object" ||
    response === null
  ) {
    throw new TypeError(
      "Invalid pagination response."
    );
  }

  const data =
    response as Record<string, unknown>;

  /* Validate results */

  if (!Array.isArray(data.results)) {
    throw new TypeError(
      "Pagination response must contain a results array."
    );
  }

  /* Validate count */

  if (
    typeof data.count !== "number" ||
    !Number.isSafeInteger(data.count) ||
    data.count < 0
  ) {
    throw new TypeError(
      "Pagination response must contain a valid count."
    );
  }

  const results = data.results as TData[];

  /* ========================================
     Syrax pagination format
     ======================================== */

  if (typeof data.hasMore === "boolean") {
    return {
      results,
      count: data.count,
      hasMore: data.hasMore,
    };
  }

  /* ========================================
     Django REST Framework format
     ======================================== */

  if (
    typeof data.next === "string" ||
    data.next === null
  ) {
    return {
      results,
      count: data.count,
      hasMore:
        data.next !== null &&
        data.next.length > 0,
    };
  }

  /* ========================================
     Generic numeric pagination
     ======================================== */

  return {
    results,
    count: data.count,
  };
}