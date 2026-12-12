import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import DocsTableOfContents
  from "./DocsTableOfContents";

import type {
  DocsHeading,
  DocsLayoutProps,
} from "./documentation.types";

export default function DocsLayout({
  children,
  pageKey,
}: DocsLayoutProps) {
  const contentRef =
    useRef<HTMLDivElement>(null);

  const [headings, setHeadings] =
    useState<DocsHeading[]>([]);

  const [activeId, setActiveId] =
    useState("");

  /* ========================================
     Collect document headings
     ======================================== */

  const collectHeadings = useCallback(() => {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    const elements =
      content.querySelectorAll<HTMLElement>(
        "[data-docs-heading][id]"
      );

    const nextHeadings = Array.from(elements)
      .map((element) => ({
        id: element.id,

        title:
          element.textContent?.trim() ?? "",

        level: Number(
          element.tagName.substring(1)
        ) || 2,
      }))
      .filter(
        (heading) => heading.title.length > 0
      );

    setHeadings((previous) => {
      if (
        JSON.stringify(previous) ===
        JSON.stringify(nextHeadings)
      ) {
        return previous;
      }

      return nextHeadings;
    });
  }, []);

  /* ========================================
     Detect document changes
     ======================================== */

  useEffect(() => {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    collectHeadings();

    const observer = new MutationObserver(
      collectHeadings
    );

    observer.observe(content, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
    };
  }, [
    pageKey,
    collectHeadings,
  ]);

  /* ========================================
     Active heading
     ======================================== */

  useEffect(() => {
    let frame: number | null = null;

    function updateActiveHeading() {
      const content = contentRef.current;

      if (!content) {
        return;
      }

      const elements = Array.from(
        content.querySelectorAll<HTMLElement>(
          "[data-docs-heading][id]"
        )
      );

      if (elements.length === 0) {
        setActiveId("");
        return;
      }

      let currentId =
        elements[0]?.id ?? "";

      for (const element of elements) {
        if (
          element.getBoundingClientRect().top
          <= 140
        ) {
          currentId = element.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    }

    function scheduleUpdate() {
      if (frame !== null) {
        return;
      }

      frame = requestAnimationFrame(() => {
        frame = null;

        updateActiveHeading();
      });
    }

    updateActiveHeading();

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      {
        capture: true,
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      scheduleUpdate
    );

    return () => {
      window.removeEventListener(
        "scroll",
        scheduleUpdate,
        true
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, [headings, pageKey]);

  /* ========================================
     Navigate to heading
     ======================================== */

  function navigateToHeading(id: string) {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    const heading = Array.from(
      content.querySelectorAll<HTMLElement>(
        "[data-docs-heading][id]"
      )
    ).find(
      (element) => element.id === id
    );

    if (!heading) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    heading.scrollIntoView({
      behavior: reduceMotion
        ? "instant"
        : "smooth",
      block: "start",
    });

    setActiveId(id);
  }

  return (
    <div
      className="docs-layout"
      data-has-toc={headings.length > 0}
    >
      <div
        ref={contentRef}
        className="docs-layout-content"
      >
        {children}
      </div>

      {headings.length > 0 && (
        <DocsTableOfContents
          headings={headings}
          activeId={activeId}
          onNavigate={navigateToHeading}
        />
      )}
    </div>
  );
}
