# @syrax_cold/syrax-tools

Server-first tools for Next.js App Router. `SeverInfinityList` works with an absolute endpoint and no global setup.

```bash
npm install @syrax_cold/syrax-tools
```

```tsx
import { SeverInfinityList } from "@syrax_cold/syrax-tools/server";
import "@syrax_cold/syrax-tools/styles.css";

<SeverInfinityList<Post>
  endpoint="https://api.example.com/posts/"
  pageSize={10}
  item={(post) => <PostCard post={post} />}
/>
```

## Relative endpoints

Pass the URL directly:

```tsx
<SeverInfinityList<Post>
  endpoint="/posts/"
  host={process.env.BACKEND_URL}
  item={(post) => <PostCard post={post} />}
/>
```

For shared configuration, call `configureServerRequests({ baseURL })` or define the private server variable `SYRAX_SERVER_BASE_URL`. There is no localhost fallback. Existing named `hosts` remain supported.

## Authentication

Authentication is provider-neutral and resolved for every request:

```tsx
<SeverInfinityList<Post>
  endpoint="/posts/"
  host={process.env.BACKEND_URL}
  access
  getAccessToken={async () => (await getServerSession(options))?.accessToken}
  onUnauthorized={() => redirect("/login")}
  item={(post) => <PostCard post={post} />}
/>
```

Missing tokens fail with `ServerRequestAuthError`. Tokens are never stored globally or serialized to client components. Authenticated requests use `no-store`, and credentials are rejected for origins outside the configured destination. HTTP redirects are not followed.

## Cache policy

| Request | Effective policy |
| --- | --- |
| Public, no cache props | `no-store` |
| Public + `serverTag` | `force-cache` with tags |
| Public + positive `revalidate` | `force-cache` with time revalidation |
| `revalidate={0}` | `no-store`; cache metadata omitted |
| Authenticated or mutation | `no-store`; cache metadata omitted |

`serverTag` enables native Next.js tags; invalidate them with `revalidateTag`/`updateTag`. `resetKey` and `resetOnRefresh` reset client accumulation/navigation and do not invalidate server data. Custom fetchers own their cache policy.

## Resolution order

1. `fetcher`
2. `requestManager`
3. Tool-local request callbacks such as `getAccessToken`
4. Shared `configureServerRequests` configuration
5. Internal zero-config manager

Local configuration creates a request-scoped manager and does not mutate shared state. Responses shaped as `{ results, count, hasMore? }`, Django REST Framework `{ count, next, results }`, and generic `{ count, results }` are normalized automatically. `djangoPaginationAdapter` remains public.

Use `@syrax_cold/syrax-tools/server/request` for request management without list components. Next.js is an optional peer for this lower-level entry. Import the compiled stylesheet once; consumers do not need Tailwind.

## Español

Herramientas *server-first* para Next.js App Router. `SeverInfinityList` funciona con una URL absoluta sin configuración global. Los endpoints relativos se resuelven con `host`, `configureServerRequests({ baseURL })` o `SYRAX_SERVER_BASE_URL`; nunca se usa localhost implícitamente.

La autenticación se resuelve por petición mediante `getAccessToken`, sin guardar tokens globales ni enviarlos al cliente. Las peticiones autenticadas usan `no-store`. La precedencia es: `fetcher`, manager explícito, configuración local, configuración compartida y manager interno.

Consulta la guía de migración del repositorio y la documentación completa en <https://rf0-d.github.io/syrax-ui/>.
