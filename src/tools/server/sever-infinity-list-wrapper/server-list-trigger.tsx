"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";

import type { ReactNode } from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  normalizePage,
} from "./server-list.utils.js";

import {
  ServerListLoading,
} from "./server-list-loading.js";

interface ServerListInfiniteTriggerProps {
  page: number;
  pageParam: string;
  hasMore: boolean;
  rootMargin: string;
  threshold: number;
  autoLoad: boolean;
  enabled: boolean;
  loadMoreLabel: string;
  retryLabel: string;
  loadingMore?: ReactNode;
}

export function ServerListInfiniteTrigger({
  page,
  pageParam,
  hasMore,
  rootMargin,
  threshold,
  autoLoad,
  enabled,
  loadMoreLabel,
  retryLabel,
  loadingMore,
}: ServerListInfiniteTriggerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const triggerRef =
    useRef<HTMLDivElement>(null);

  const requestedPageRef =
    useRef<number | null>(null);

  const [isPending, startTransition] =
    useTransition();

  const [failed, setFailed] =
    useState(false);

  const [observerAvailable, setObserverAvailable] =
    useState(true);

  const query = searchParams.toString();

  /* Browser support */

  useEffect(() => {
    setObserverAvailable(
      typeof IntersectionObserver !== "undefined"
    );
  }, []);

  /* Request the next page */

  const loadNextPage = useCallback(() => {
    if (
      !enabled ||
      !hasMore ||
      isPending ||
      requestedPageRef.current === page
    ) {
      return;
    }

    const currentParams =
      new URLSearchParams(window.location.search);

    const currentPage = normalizePage(
      currentParams.get(pageParam) ?? undefined
    );

    if (currentPage !== page) {
      return;
    }

    requestedPageRef.current = page;

    setFailed(false);

    currentParams.set(
      pageParam,
      String(page + 1)
    );

    startTransition(() => {
      router.replace(
        `${pathname}?${currentParams.toString()}`,
        {
          scroll: false,
        }
      );
    });
  }, [
    enabled,
    hasMore,
    isPending,
    page,
    pageParam,
    pathname,
    router,
  ]);

  /* Detect an unfinished navigation */

  useEffect(() => {
    if (
      isPending ||
      requestedPageRef.current !== page
    ) {
      return;
    }

    const currentPage = normalizePage(
      searchParams.get(pageParam) ?? undefined
    );

    if (currentPage === page) {
      requestedPageRef.current = null;
      setFailed(true);
    }
  }, [
    isPending,
    page,
    pageParam,
    searchParams,
  ]);

  /* Automatic infinite scroll */

  useEffect(() => {
    const element = triggerRef.current;

    if (
      !element ||
      !enabled ||
      !hasMore ||
      !autoLoad ||
      !observerAvailable ||
      isPending ||
      failed
    ) {
      return;
    }

    if (
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some(
          (entry) => entry.isIntersecting
        );

        if (!visible) {
          return;
        }

        observer.disconnect();

        loadNextPage();
      },
      {
        root: null,
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [
    enabled,
    hasMore,
    autoLoad,
    observerAvailable,
    isPending,
    failed,
    loadNextPage,
    rootMargin,
    threshold,
    query,
  ]);

  if (!hasMore || !enabled) {
    return null;
  }

  const showManualButton =
    !autoLoad ||
    !observerAvailable ||
    failed;

  return (
    <div
      ref={triggerRef}
      aria-busy={isPending}
      className={[
        "syrax:flex",
        "syrax:w-full",
        "syrax:min-h-12",
        "syrax:flex-col",
        "syrax:items-center",
        "syrax:justify-center",
        "syrax:gap-3",
        "syrax:py-6",
      ].join(" ")}
    >
      {isPending ? (
        loadingMore !== undefined
          ? loadingMore
          : <ServerListLoading />
      ) : showManualButton ? (
        <button
          type="button"
          onClick={loadNextPage}
          className={[
            "syrax:cursor-pointer",
            "syrax:rounded-(--syrax-radius)",
            "syrax:border",
            "syrax:border-solid",
            "syrax:border-(color:--syrax-border)",
            "syrax:bg-transparent",
            "syrax:px-4",
            "syrax:py-2",
            "syrax:text-sm",
            "syrax:text-(color:--syrax-foreground)",
            "syrax:hover:bg-(--syrax-muted)",
            "syrax:focus-visible:outline-2",
            "syrax:focus-visible:outline-(color:--syrax-ring)",
          ].join(" ")}
        >
          {failed
            ? retryLabel
            : loadMoreLabel}
        </button>
      ) : null}
    </div>
  );
}