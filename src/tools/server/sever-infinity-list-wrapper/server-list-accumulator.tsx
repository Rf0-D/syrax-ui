"use client";

import {
  Fragment,
  useEffect,
  useState,
} from "react";

import type {
  ReactNode,
} from "react";

import type {
  ServerListRenderedPage,
} from "./server-list.types.js";

import {
  ServerListInfiniteTrigger,
} from "./server-list-trigger.js";

import {
  useServerListReset,
} from "./server-list-reset.js";

interface ServerListAccumulatorProps {
  renderedPage: ServerListRenderedPage;

  pageParam: string;

  rootMargin: string;

  threshold: number;

  autoLoad: boolean;

  resetOnRefresh: boolean;

  loadMoreLabel: string;

  retryLabel: string;

  listClassName?: string;

  loadingMore?: ReactNode;

  noDataMessage?: ReactNode;

  endMessage?: ReactNode;
}

type SavedPages = Record<
  number,
  ServerListRenderedPage
>;

export function ServerListAccumulator({
  renderedPage,
  pageParam,
  rootMargin,
  threshold,
  autoLoad,
  resetOnRefresh,
  loadMoreLabel,
  retryLabel,
  listClassName,
  loadingMore,
  noDataMessage,
  endMessage,
}: ServerListAccumulatorProps) {
  const {
    page,
    count,
    hasMore,
  } = renderedPage;

  const ready = useServerListReset({
    page,
    pageParam,
    resetOnRefresh,
  });

  const [savedPages, setSavedPages] =
    useState<SavedPages>(() => ({
      [page]: renderedPage,
    }));

  /* Save each received server-rendered page */

  useEffect(() => {
    setSavedPages((previous) => {
      if (page === 1) {
        return {
          1: renderedPage,
        };
      }

      if (
        previous[page] === renderedPage
      ) {
        return previous;
      }

      const nextPages: SavedPages = {};

      for (const entry of Object.values(previous)) {
        if (entry.page <= page) {
          nextPages[entry.page] = entry;
        }
      }

      nextPages[page] = renderedPage;

      return nextPages;
    });
  }, [page, renderedPage]);

  /* Include the current server response immediately */

  const visiblePages: SavedPages =
    page === 1
      ? { 1: renderedPage }
      : {
          ...savedPages,
          [page]: renderedPage,
        };

  const orderedPages = Object.values(
    visiblePages
  )
    .filter(
      (entry) => entry.page <= page
    )
    .sort(
      (a, b) => a.page - b.page
    );

  const loadedCount = orderedPages.reduce(
    (total, entry) =>
      total + entry.itemCount,
    0
  );

  const hasContent =
    count > 0 &&
    loadedCount > 0;

  return (
    <div
      className="syrax:flex syrax:flex-col"
      data-page={page}
      data-loaded-count={loadedCount}
      data-total-count={count}
    >
      {hasContent ? (
        <div
          className={
            listClassName ??
            "syrax:flex syrax:flex-col syrax:gap-4"
          }
        >
          {orderedPages.map(
            (entry) => (
              <Fragment key={entry.page}>
                {entry.content}
              </Fragment>
            )
          )}
        </div>
      ) : (
        <div className="syrax:py-6">
          {noDataMessage !== undefined
            ? noDataMessage
            : (
              <p className="syrax:text-sm syrax:text-(color:--syrax-muted-foreground)">
                No data available.
              </p>
            )}
        </div>
      )}

      {hasMore ? (
        <ServerListInfiniteTrigger
          key={page}
          page={page}
          pageParam={pageParam}
          hasMore={hasMore}
          rootMargin={rootMargin}
          threshold={threshold}
          autoLoad={autoLoad}
          enabled={ready}
          loadMoreLabel={loadMoreLabel}
          retryLabel={retryLabel}
          {...(loadingMore !== undefined
            ? { loadingMore }
            : {})}
        />
      ) : (
        hasContent && (
          <div
            className={[
              "syrax:flex",
              "syrax:w-full",
              "syrax:justify-center",
              "syrax:py-8",
            ].join(" ")}
          >
            {endMessage !== undefined
              ? endMessage
              : (
                <div className="syrax:text-center">
                  <p className="syrax:text-sm syrax:font-semibold">
                    You're all caught up!
                  </p>

                  <p className="syrax:text-sm syrax:text-(color:--syrax-muted-foreground)">
                    No more content to display.
                  </p>
                </div>
              )}
          </div>
        )
      )}
    </div>
  );
}