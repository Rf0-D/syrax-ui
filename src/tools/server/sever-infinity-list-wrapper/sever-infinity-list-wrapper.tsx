import "server-only";

import { Suspense } from "react";

import type {
  SeverInfinityListWrapperProps,
} from "./server-list.types.js";

import {
  ServerListContent,
} from "./server-list-content.js";

import {
  ServerListLoading,
} from "./server-list-loading.js";

import {
  createListKey,
  normalizePageSize,
} from "./server-list.utils.js";

/* ========================================
   SeverInfinityListWrapper
   ======================================== */

export function SeverInfinityListWrapper<TData>({
  fallback,
  ...props
}: SeverInfinityListWrapperProps<TData>) {
  const boundaryKey = createListKey({
    endpoint: props.endpoint,
    host: props.host,
    params: props.params ?? {},
    pageParam: props.pageParam ?? "page",

    pageSize: normalizePageSize(
      props.pageSize ?? 9
    ),

    access: props.access ?? false,

    keyPrefix: props.keyPrefix,
    resetKey: props.resetKey,
    serverTag: props.serverTag,
  });

  return (
    <Suspense
      key={boundaryKey}
      fallback={
        fallback !== undefined
          ? fallback
          : <ServerListLoading />
      }
    >
      <ServerListContent<TData>
        {...props}
      />
    </Suspense>
  );
}