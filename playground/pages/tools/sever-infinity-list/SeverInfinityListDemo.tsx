import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@syrax_cold/syrax-ui";

import Preview from "../../../components/Preview";
import { useLanguage } from "../../../i18n";

const publications = Array.from(
  { length: 50 },
  (_, index) => ({ id: index + 1 })
);

const productionCode = `// app/publications/page.tsx — Next.js Server Component
import {
  SeverInfinityList,
  type ServerListParams,
} from "@syrax_cold/syrax-tools/server";

export default async function PublicationsPage({
  searchParams,
}: {
  searchParams: Promise<ServerListParams>;
}) {
  return (
    <SeverInfinityList<Publication>
      endpoint="/publications"
      params={await searchParams}
      pageSize={5}
      fetcher={getPublications}
      getItemKey={(publication) => publication.id}
      autoLoad
      rootMargin="100px"
      item={(publication) => (
        <PublicationCard publication={publication} />
      )}
    />
  );
}`;

export default function SeverInfinityListDemo() {
  const { language } = useLanguage();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [loading, setLoading] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);
  const timeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  const count = publications.length;
  const loadedCount = Math.min(page * pageSize, count);
  const hasMore = loadedCount < count;

  const copy = language === "es"
    ? {
        title: "Demostración de desplazamiento infinito",
        description: "Desplázate dentro de la lista para cargar la página siguiente. La vista usa datos locales para simular la respuesta del servidor.",
        currentPage: "Página actual",
        loadedRecords: "Registros cargados",
        pageSize: "Tamaño de página",
        reset: "Restablecer",
        hint: "Desplázate dentro del contenedor para cargar más publicaciones automáticamente.",
        listLabel: "Lista de publicaciones simulada",
        publication: "Publicación",
        page: "Página",
        itemDescription: "Contenido de publicación renderizado de forma simulada.",
        loading: "Cargando la página siguiente…",
        complete: "¡Llegaste al final!",
        noMore: "No hay más publicaciones para mostrar.",
      }
    : {
        title: "Infinite-scroll demonstration",
        description: "Scroll inside the list to load the next page. This preview uses local data to simulate the server response.",
        currentPage: "Current page",
        loadedRecords: "Loaded records",
        pageSize: "Page size",
        reset: "Reset",
        hint: "Scroll inside the container to load more publications automatically.",
        listLabel: "Simulated publications list",
        publication: "Publication",
        page: "Page",
        itemDescription: "Simulated server-rendered publication content.",
        loading: "Loading the next page…",
        complete: "You're all caught up!",
        noMore: "No more publications to display.",
      };

  useEffect(() => {
    const container = containerRef.current;
    const trigger = triggerRef.current;

    if (!container || !trigger || !hasMore || loading) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          !entries.some((entry) => entry.isIntersecting) ||
          loadingRef.current
        ) {
          return;
        }

        loadingRef.current = true;
        observer.disconnect();
        setLoading(true);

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

    return () => observer.disconnect();
  }, [page, pageSize, hasMore, loading]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }

      loadingRef.current = false;
    };
  }, []);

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
    <Preview
      title={copy.title}
      description={copy.description}
      code={productionCode}
      codeLanguage="tsx"
    >
      <div className="docs-server-list">
        <div
          className="docs-server-list-stats"
          aria-live="polite"
        >
          <Card size="sm">
            <CardDescription>
              {copy.currentPage}
            </CardDescription>
            <CardTitle>{page}</CardTitle>
          </Card>

          <Card size="sm">
            <CardDescription>
              {copy.loadedRecords}
            </CardDescription>
            <CardTitle>
              {loadedCount}/{count}
            </CardTitle>
          </Card>
        </div>

        <div className="docs-server-list-controls">
          <label htmlFor="server-list-page-size">
            {copy.pageSize}
          </label>

          <select
            id="server-list-page-size"
            value={pageSize}
            onChange={(event) =>
              resetList(Number(event.target.value))
            }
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
            {copy.reset}
          </Button>
        </div>

        <p className="docs-server-list-hint">
          {copy.hint}
        </p>

        <div
          ref={containerRef}
          className="docs-server-list-content"
          tabIndex={0}
          aria-label={copy.listLabel}
          aria-busy={loading}
        >
          {publications
            .slice(0, loadedCount)
            .map((publication) => (
              <Card key={publication.id}>
                <CardHeader>
                  <CardTitle>
                    {copy.publication} {publication.id}
                  </CardTitle>
                  <CardDescription>
                    {copy.page}{" "}
                    {Math.ceil(publication.id / pageSize)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {copy.itemDescription}
                </CardContent>
              </Card>
            ))}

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
                  <span>{copy.loading}</span>
                </div>
              )}
            </div>
          ) : (
            <div
              className="docs-server-list-end"
              role="status"
            >
              <strong>{copy.complete}</strong>
              <p>{copy.noMore}</p>
            </div>
          )}
        </div>

        <code>
          ?page={page}&amp;page_size={pageSize}
        </code>
      </div>
    </Preview>
  );
}

