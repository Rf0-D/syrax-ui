"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  normalizePage,
} from "./server-list.utils.js";

interface ServerListResetOptions {
  page: number;

  pageParam: string;

  resetOnRefresh: boolean;
}

const checkedLocations =
  new Set<string>();

export function useServerListReset({
  page,
  pageParam,
  resetOnRefresh,
}: ServerListResetOptions): boolean {
  const router = useRouter();

  const pathname = usePathname();

  const searchParams = useSearchParams();

  const resettingRef = useRef(false);

  const [ready, setReady] =
    useState(!resetOnRefresh);

  useEffect(() => {
    if (!resetOnRefresh) {
      setReady(true);
      return;
    }

    if (resettingRef.current) {
      return;
    }

    const key = `${pathname}:${pageParam}`;

    if (checkedLocations.has(key)) {
      setReady(true);
      return;
    }

    checkedLocations.add(key);

    const navigation =
      performance.getEntriesByType(
        "navigation"
      )[0] as PerformanceNavigationTiming | undefined;

    if (navigation?.type !== "reload") {
      setReady(true);
      return;
    }

    const params = new URLSearchParams(
      window.location.search
    );

    const currentPage = normalizePage(
      params.get(pageParam) ?? undefined
    );

    if (currentPage <= 1) {
      setReady(true);
      return;
    }

    resettingRef.current = true;

    setReady(false);

    params.delete(pageParam);

    const query = params.toString();

    router.replace(
      query
        ? `${pathname}?${query}`
        : pathname,
      {
        scroll: true,
      }
    );
  }, [
    resetOnRefresh,
    pathname,
    pageParam,
    router,
  ]);

  useEffect(() => {
    if (!resettingRef.current) {
      return;
    }

    const currentPage = normalizePage(
      searchParams.get(pageParam) ?? undefined
    );

    if (
      currentPage !== 1 ||
      page !== 1
    ) {
      return;
    }

    resettingRef.current = false;

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setReady(true);
  }, [
    page,
    pageParam,
    searchParams,
  ]);

  return ready;
}