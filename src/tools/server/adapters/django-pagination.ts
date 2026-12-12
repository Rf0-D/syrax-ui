import type {
  ServerListResponse,
} from "../sever-infinity-list-wrapper/server-list.types.js";

export interface DjangoPaginationResponse<TData> {
  count: number;

  next: string | null;

  previous: string | null;

  results: TData[];
}

export function djangoPaginationAdapter<TData>(
  response: DjangoPaginationResponse<TData>
): ServerListResponse<TData> {
  return {
    results: response.results,
    count: response.count,
    hasMore: response.next !== null,
  };
}