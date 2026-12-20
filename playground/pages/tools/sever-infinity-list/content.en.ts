import type { DocumentationContent } from "./content.types";

const en = {
  overview: {
    title: "SeverInfinityList",
    description: "A server-first infinite list for numbered APIs in Next.js App Router applications.",
    sections: [
      {
        id: "compatibility",
        title: "Next.js compatibility",
        paragraphs: [
          "The production component requires a compatible Next.js App Router server-component environment. The interactive preview below runs in this Vite playground and simulates server responses with local data; it does not import the server-only package entry.",
        ],
        callout: {
          variant: "warning",
          body: "The verified public name is `SeverInfinityList`. `ServerInfinityList` is not currently exported.",
        },
      },
      {
        id: "example-flow",
        title: "How the example works",
        paragraphs: [
          "Reaching the bottom advances the simulated `page` value and appends another local page without removing earlier publications. In production, the internal trigger updates the URL, Next.js renders the next page on the server, and the client accumulator keeps previous rendered pages visible.",
          "Change the page size or reset the preview to restart from page 1. The Code tab shows the actual public API used in a Next.js server component.",
        ],
      },
      {
        id: "building-blocks",
        title: "Six building blocks",
        table: {
          columns: ["Block", "Environment", "Responsibility"],
          rows: [
            ["List", "Server", "Public Suspense wrapper and list identity"],
            ["Content", "Server", "Fetches, normalizes, validates, and renders one page"],
            ["Accumulator", "Client", "Keeps previously rendered pages visible"],
            ["Trigger", "Client", "Observes the viewport or exposes the manual button"],
            ["Loading", "Shared", "Default accessible pending indicator"],
            ["Reset", "Client", "Returns a reloaded later page to page 1"],
          ],
        },
        quickStartLink: "Continue to Quick Start.",
      },
    ],
  },
  "quick-start": {
    title: "Quick Start",
    description: "Install the required package and render a complete page-based list.",
    sections: [
      {
        id: "requirements",
        title: "Requirements",
        paragraphs: [
          "`SeverInfinityList` requires React 18 or 19 and a compatible Next.js App Router.",
        ],
        code: "install",
        language: "bash",
      },
      {
        id: "styles",
        title: "Import styles once",
        paragraphs: [
          "Import the independent Tools stylesheet from the root layout.",
        ],
        code: "rootLayout",
        language: "tsx",
      },
      {
        id: "minimal-example",
        title: "Minimal working example",
        paragraphs: [
          "An absolute endpoint needs no manager, provider, initialization module, or custom fetcher. `endpoint` and `item` are required, and every item needs a valid `id` or `getItemKey`.",
        ],
        code: "quickStart",
        language: "tsx",
      },
      {
        id: "result",
        title: "Result",
        paragraphs: [
          "The first page is rendered behind Suspense. When the trigger becomes visible, the URL advances to the next numbered page and the new server-rendered content is appended. A custom fetcher must return `results`, `count`, and optionally `hasMore`.",
        ],
        code: "response",
        language: "json",
      },
    ],
  },
  "core-concepts": {
    title: "Core Concepts",
    description: "The six internal building blocks that produce the infinite-list behavior.",
    sections: [
      {
        id: "list",
        title: "List",
        paragraphs: [
          "`SeverInfinityList` is the public server component. It derives a stable list identity, validates the effective page size, and renders `ServerListContent` inside Suspense with either the supplied `fallback` or the default loader.",
          "It coordinates the boundary but does not fetch or accumulate pages itself.",
        ],
      },
      {
        id: "content",
        title: "Content",
        paragraphs: [
          "`ServerListContent` runs on the server. It reads the numbered page, invokes a custom fetcher or `ServerRequestManager`, normalizes and validates the response, renders each item, and packages the result as one rendered page.",
          "Errors are not caught by the list and continue to the nearest React or Next.js error boundary.",
        ],
      },
      {
        id: "accumulator",
        title: "Accumulator",
        paragraphs: [
          "`ServerListAccumulator` is internal client state keyed by page number. It keeps earlier server-rendered React content visible, inserts the latest page, and renders pages in numeric order.",
          "It stores rendered pages rather than raw records and does not deduplicate items or provide a data cache.",
        ],
      },
      {
        id: "trigger",
        title: "Trigger",
        paragraphs: [
          "`ServerListInfiniteTrigger` is the client navigation control. In automatic mode it observes its sentinel with `IntersectionObserver`; in manual mode or without observer support it shows a native button.",
          "It advances `pageParam` with `router.replace`, prevents repeated navigation from the same page, and never fetches data directly.",
        ],
      },
      {
        id: "loading",
        title: "Loading",
        paragraphs: [
          "`ServerListLoading` is the shared default status indicator. The server Suspense boundary uses it for initial loading and the client trigger uses it while navigation is pending.",
          "`fallback` and `loadingMore` replace those two appearances independently.",
        ],
      },
      {
        id: "reset",
        title: "Reset",
        paragraphs: [
          "`useServerListReset` runs on the client. With `resetOnRefresh` enabled, reloading a URL on a page greater than 1 removes that page parameter, returns to page 1, and delays the trigger until the reset finishes.",
          "This resets navigation state; it does not invalidate framework or backend caches.",
        ],
      },
    ],
  },
  guides: {
    title: "Guides",
    description: "Focused patterns for pagination, loading, filtering, responses, caching, and styling.",
    sections: [
      {
        id: "endpoints-auth",
        title: "Endpoints and authentication",
        paragraphs: [
          "Absolute endpoints work immediately. For a relative endpoint, pass an absolute `host`, configure a shared `baseURL`, or set the server-only `SYRAX_SERVER_BASE_URL` variable.",
          "Set `access` and provide `getAccessToken` to resolve credentials inside each request. Missing credentials throw; authenticated responses always use `no-store`, and redirects are never followed.",
        ],
        code: "authentication",
        language: "tsx",
      },
      {
        id: "pagination",
        title: "Pagination",
        paragraphs: [
          "Only numbered pages are supported. `pageSize` defaults to 9; invalid URL page values become 1. Explicit `hasMore` wins, otherwise the list compares page with `Math.ceil(count / pageSize)`.",
          "`pageParam` is the source of truth for both the URL and backend page key. Cursor and offset navigation are not implemented.",
        ],
        code: "pagePagination",
        language: "tsx",
      },
      {
        id: "infinite-scroll",
        title: "Infinite Scroll",
        paragraphs: [
          "Automatic loading observes the browser viewport using `rootMargin` and `threshold`. Set `autoLoad={false}` for a button. The observer root cannot be changed to a nested scroll container.",
        ],
        code: "infiniteScroll",
        language: "tsx",
      },
      {
        id: "filters-search",
        title: "Filters and Search",
        paragraphs: [
          "Pass server filters through `params`. Changing them creates a new list identity, but your application must reset or remove the page query, implement controls and debounce, and apply filtering or sorting in the API.",
        ],
        code: "search",
        language: "tsx",
      },
      {
        id: "loading-empty",
        title: "Loading and Empty States",
        paragraphs: [
          "Use `fallback`, `loadingMore`, `noDataMessage`, and `endMessage` for visual states. Request errors require the surrounding Next.js `error.tsx`; `retryLabel` only covers a navigation that did not advance.",
        ],
        code: "customStates",
        language: "tsx",
      },
      {
        id: "response-adapters",
        title: "Response Adapters",
        paragraphs: [
          "Adapters convert manager response data into `{ results, count, hasMore? }`. The default path understands Syrax-shaped, Django-style, and generic count responses. Custom fetchers already return the normalized contract and skip adapters.",
        ],
        code: "customAdapter",
        language: "typescript",
      },
      {
        id: "cache-refresh",
        title: "Cache and Refresh",
        paragraphs: [
          "Public requests default to `no-store`. Tags or positive revalidation opt into native Next.js caching. Authenticated requests remain `no-store`; contradictory options are normalized. `resetKey` discards accumulated rendering identity but does not invalidate Next.js data.",
        ],
        code: "requestManager",
        language: "tsx",
      },
      {
        id: "styling-customization",
        title: "Styling and Customization",
        paragraphs: [
          "Import `@syrax_cold/syrax-tools/styles.css`, override `--syrax-tools-*` tokens, and use `className`, `listClassName`, or `itemWrapperClassName`. A custom `listClassName` replaces the default item-container layout class.",
        ],
        code: "styles",
        language: "tsx",
      },
    ],
  },
  examples: {
    title: "Examples",
    description: "A small set of distinct patterns supported by the current public API.",
    sections: [
      {
        id: "real-world",
        title: "Authenticated city publications",
        paragraphs: [
          "Local authentication, filters, tags, empty state, and end state compose without application-specific Syrax infrastructure.",
        ],
        code: "antu",
        language: "tsx",
      },
      {
        id: "basic",
        title: "Basic infinite list",
        paragraphs: [
          "Render numbered server pages and load the next page when the viewport trigger appears.",
        ],
        code: "pagePagination",
        language: "tsx",
      },
      {
        id: "manual",
        title: "Manual loading",
        paragraphs: [
          "Disable automatic observation to expose an explicit load-more button while retaining accumulated pages.",
        ],
        code: "manualPagination",
        language: "tsx",
      },
      {
        id: "catalog",
        title: "Responsive product catalog",
        paragraphs: [
          "Use consumer classes for a responsive grid. The list does not remove duplicate products across pages.",
        ],
        code: "grid",
        language: "tsx",
      },
      {
        id: "search",
        title: "Search and filtering",
        paragraphs: [
          "Keep filters in the URL with a native GET form and reset pagination when applying new values.",
        ],
        code: "search",
        language: "tsx",
      },
      {
        id: "adapter",
        title: "Custom response adapter",
        paragraphs: [
          "Normalize a backend-specific envelope before runtime list validation.",
        ],
        code: "customAdapter",
        language: "typescript",
      },
      {
        id: "states",
        title: "Custom loading and empty states",
        paragraphs: [
          "Replace the initial, additional, empty, and completed presentation independently.",
        ],
        code: "customStates",
        language: "tsx",
      },
    ],
  },
  "api-reference": {
    title: "API Reference",
    description: "Public exports, properties, defaults, and callback contracts.",
    sections: [
      {
        id: "exports",
        title: "Public exports",
        table: {
          columns: ["Export", "Kind", "Description"],
          rows: [
            ["SeverInfinityList", "Component", "Generic async server wrapper"],
            ["createServerListSearchParams", "Function", "Serializes `ServerListParams`"],
            ["djangoPaginationAdapter", "Function", "Normalizes a typed Django response"],
            ["SeverInfinityListProps", "Type", "Component properties"],
            ["ServerListParams", "Type", "String/string-array query record"],
            ["ServerListResponse", "Interface", "Normalized paginated response"],
            ["ServerListResponseAdapter", "Type", "Raw-response adapter callback"],
            ["ServerListFetcher", "Type", "Custom async data source"],
            ["ServerListFetcherOptions", "Interface", "Custom fetcher arguments"],
            ["ServerListRenderer", "Type", "Item rendering callback"],
            ["DjangoPaginationResponse", "Interface", "Django REST Framework envelope"],
          ],
        },
      },
      {
        id: "request-pagination-props",
        title: "Request and pagination properties",
        table: {
          columns: ["Property", "Type", "Default", "Required", "Description"],
          rows: [
            ["endpoint", "string", "—", "Yes", "Absolute URL or relative API endpoint"],
            ["params", "ServerListParams", "{}", "No", "Filters and current URL page"],
            ["access", "boolean", "false", "No", "Requests bearer authentication"],
            ["host", "string", "default", "No", "Absolute base URL or configured host alias"],
            ["cache", "ServerRequestCache", "manager policy", "No", "Forwarded fetch cache policy"],
            ["serverTag", "string[]", "undefined", "No", "Next.js cache tags"],
            ["revalidate", "number | false", "undefined", "No", "Next.js revalidation value"],
            ["requestManager", "ServerRequestManager", "resolved internally", "No", "Explicit request manager"],
            ["getAccessToken", "() => token", "undefined", "No", "Per-request token provider"],
            ["getHeaders", "(context) => HeadersInit", "undefined", "No", "Per-request headers"],
            ["onUnauthorized", "() => void", "undefined", "No", "Handles HTTP 401"],
            ["fetcher", "ServerListFetcher<TData>", "undefined", "No", "Replaces the manager path"],
            ["responseAdapter", "ServerListResponseAdapter<TData>", "internal normalizer", "No", "Normalizes manager data"],
            ["pageSize", "number", "9", "No", "Positive integer page size"],
            ["pageParam", "string", "page", "No", "URL pagination key"],
          ],
        },
      },
      {
        id: "rendering-state-props",
        title: "Rendering and state properties",
        table: {
          columns: ["Property", "Type", "Default", "Required", "Description"],
          rows: [
            ["getItemKey", "(item) => Key", "item.id", "No", "Stable item key"],
            ["item", "ServerListRenderer<TData>", "—", "Yes", "Renders item, global index, and current-page results"],
            ["header", "(count) => ReactNode", "undefined", "No", "Content above the list"],
            ["fallback", "ReactNode", "default loader", "No", "Initial Suspense fallback"],
            ["loadingMore", "ReactNode", "default loader", "No", "Next-page pending content"],
            ["noDataMessage", "ReactNode", "No data available.", "No", "Empty content"],
            ["endMessage", "ReactNode", "caught-up message", "No", "Completed content"],
            ["className", "string", "syrax-tools-list", "No", "Outer wrapper class"],
            ["listClassName", "string", "syrax-tools-list-items", "No", "Item-container class"],
            ["itemWrapperClassName", "string", "undefined", "No", "Each item wrapper class"],
            ["keyPrefix", "string", "endpoint", "No", "Item-key prefix"],
          ],
        },
      },
      {
        id: "behavior-props",
        title: "Observer, reset, and labels",
        table: {
          columns: ["Property", "Type", "Default", "Required", "Description"],
          rows: [
            ["rootMargin", "string", "100px", "No", "Observer root margin"],
            ["threshold", "number", "0", "No", "Observer threshold"],
            ["autoLoad", "boolean", "true", "No", "Automatic viewport loading"],
            ["resetOnRefresh", "boolean", "true", "No", "Returns a reloaded later page to page 1"],
            ["resetKey", "string | number", "undefined", "No", "Changes list identity"],
            ["loadMoreLabel", "string", "Load more", "No", "Manual action label"],
            ["retryLabel", "string", "Retry", "No", "Navigation retry label"],
          ],
        },
      },
      {
        id: "callbacks",
        title: "Callback contracts",
        table: {
          columns: ["Type", "Signature", "Return"],
          rows: [
            ["ServerListFetcher<TData>", "(options: ServerListFetcherOptions)", "Promise<ServerListResponse<TData>>"],
            ["ServerListRenderer<TData>", "(item, index, results)", "ReactNode"],
            ["ServerListResponseAdapter<TData>", "(response: unknown)", "ServerListResponse<TData>"],
            ["createServerListSearchParams", "(params: ServerListParams)", "URLSearchParams"],
          ],
        },
        callout: {
          variant: "warning",
          body: "Accumulator, trigger, reset hook, loader, and default normalizer are internal implementation details, not public imports.",
        },
      },
    ],
  },
} as const satisfies DocumentationContent;

export default en;

