import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@cold/syrax-ui";

import Preview from "../../components/Preview";

import PropertiesTable from "../../components/PropertiesTable";

import {
  severInfinityListWrapperProperties,
} from "../../data/component-properties";

/* ========================================
   Mock data
   ======================================== */

const publications = Array.from(
  { length: 50 },
  (_, index) => ({
    id: index + 1,
    title: `Publication ${index + 1}`,
    description:
      "Example of server-rendered publication content.",
  })
);

/* ========================================
   Documentation
   ======================================== */

export default function SeverInfinityListWrapperPage() {
  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] =
    useState(5);

  const [loading, setLoading] =
    useState(false);

  const containerRef =
    useRef<HTMLDivElement>(null);

  const triggerRef =
    useRef<HTMLDivElement>(null);

  const loadingRef =
    useRef(false);

  const timeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(
      null
    );

  const count = publications.length;

  const loadedCount = Math.min(
    page * pageSize,
    count
  );

  const hasMore = loadedCount < count;

  /* ========================================
     Automatic pagination simulation
     ======================================== */

  useEffect(() => {
    const container = containerRef.current;
    const trigger = triggerRef.current;

    if (
      !container ||
      !trigger ||
      !hasMore ||
      loading
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some(
          (entry) => entry.isIntersecting
        );

        if (
          !visible ||
          loadingRef.current
        ) {
          return;
        }

        loadingRef.current = true;

        observer.disconnect();

        setLoading(true);

        // Simulate server response latency.

        timeoutRef.current = setTimeout(() => {
          setPage((previous) => previous + 1);

          setLoading(false);

          loadingRef.current = false;

          timeoutRef.current = null;
        }, 700);
      },
      {
        root: container,
        rootMargin: "0px 0px 40px 0px",
        threshold: 0,
      }
    );

    observer.observe(trigger);

    return () => {
      observer.disconnect();
    };
  }, [
    page,
    pageSize,
    hasMore,
    loading,
  ]);

  /* Cleanup */

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }

      loadingRef.current = false;
    };
  }, []);

  /* Reset simulation */

  function resetList(nextPageSize = pageSize) {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);

      timeoutRef.current = null;
    }

    loadingRef.current = false;

    setLoading(false);

    setPageSize(nextPageSize);

    setPage(1);

    containerRef.current?.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Tools / SeverInfinityListWrapper
        </span>

        <h1>SeverInfinityListWrapper</h1>

        <p>
          Server-first infinite lists for Next.js
          App Router with automatic scroll pagination
          and accumulated server-rendered content.
        </p>
      </header>

      <Card variant="filled">
        <CardHeader>
          <CardTitle>
            Server environment required
          </CardTitle>

          <CardDescription>
            This tool requires Next.js App Router.
            This playground simulates server
            responses using local example data.
          </CardDescription>
        </CardHeader>
      </Card>

      <Preview
        title="Infinite scroll"
        description="Scroll to the bottom of the list to automatically load the next page."
        code={`import {
  SeverInfinityListWrapper,
} from "@cold/syrax-ui/server";

<SeverInfinityListWrapper
  params={searchParams}
  pageSize={5}
  fetcher={getPublications}
  getItemKey={(post) => post.id}
  autoLoad={true}
  rootMargin="100px"
  item={(post) => (
    <PublicationCard post={post} />
  )}
/>`}
      >
        <div className="docs-server-list">

          {/* Statistics */}

          <div className="docs-server-list-stats">
            <Card size="sm">
              <CardDescription>
                Current page
              </CardDescription>

              <CardTitle>
                {page}
              </CardTitle>
            </Card>

            <Card size="sm">
              <CardDescription>
                Loaded records
              </CardDescription>

              <CardTitle>
                {loadedCount}/{count}
              </CardTitle>
            </Card>
          </div>

          {/* Controls */}

          <div className="docs-server-list-controls">
            <label htmlFor="server-list-page-size">
              Page size
            </label>

            <select
              id="server-list-page-size"
              value={pageSize}
              onChange={(event) => {
                resetList(
                  Number(event.target.value)
                );
              }}
            >
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={9}>9</option>
            </select>

            <Button
              variant="outline"
              size="sm"
              onClick={() => resetList()}
            >
              Reset
            </Button>
          </div>

          <p className="docs-server-list-hint">
            Scroll inside the container to load
            more publications automatically.
          </p>

          {/* Scrollable list */}

          <div
            ref={containerRef}
            className="docs-server-list-content"
            tabIndex={0}
            aria-label="Publications list"
            aria-busy={loading}
          >
            {publications
              .slice(0, loadedCount)
              .map((post) => (
                <Card key={post.id}>
                  <CardHeader>
                    <CardTitle>
                      {post.title}
                    </CardTitle>

                    <CardDescription>
                      Page{" "}
                      {Math.ceil(
                        post.id / pageSize
                      )}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    {post.description}
                  </CardContent>
                </Card>
              ))}

            {/* Infinite scroll sentinel */}

            {hasMore ? (
              <div
                ref={triggerRef}
                className="docs-server-list-trigger"
              >
                {loading && (
                  <div
                    className="docs-server-list-loading"
                    role="status"
                  >
                    <span
                      className="docs-server-list-spinner"
                      aria-hidden="true"
                    />

                    <span>
                      Loading next page...
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div
                className="docs-server-list-end"
                role="status"
              >
                <strong>
                  You're all caught up!
                </strong>

                <p>
                  No more publications to display.
                </p>
              </div>
            )}
          </div>

          {/* Simulated URL */}

          <code>
            ?page={page}&amp;page_size={pageSize}
          </code>
        </div>
      </Preview>

      <PropertiesTable
        properties={
          severInfinityListWrapperProperties
        }
        note="The fetcher, item renderer and header renderer execute on the server. Authentication and cache policies are managed by the consuming application."
      />
    </article>
  );
}