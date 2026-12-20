export const listExamples = {
  install: `npm install @syrax_cold/syrax-tools`,

  rootLayout: `// app/layout.tsx
import "@syrax_cold/syrax-tools/styles.css";

export default function RootLayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`,

  quickStart: `// app/publications/page.tsx — Server Component
import { SeverInfinityList } from "@syrax_cold/syrax-tools/server";

interface Publication {
  id: number;
  title: string;
}

export default function PublicationsPage() {
  return (
    <SeverInfinityList<Publication>
      endpoint="https://api.example.com/publications/"
      pageSize={12}
      item={(publication) => (
        <article>
          <h2>{publication.title}</h2>
        </article>
      )}
    />
  );
}`,

  relativeEndpoint: `<SeverInfinityList<Publication>
  endpoint="/publications/"
  host={process.env.BACKEND_URL}
  item={(publication) => <PublicationCard post={publication} />}
/>`,

  authentication: `<SeverInfinityList<Publication>
  endpoint="/publications/"
  host={process.env.BACKEND_URL}
  access
  getAccessToken={async () => {
    const session = await getServerSession(authOptions);
    return session?.accessToken;
  }}
  onUnauthorized={() => redirect("/login")}
  item={(publication) => <PublicationCard post={publication} />}
/>`,

  response: `{
  "results": [
    { "id": 1, "title": "Native-first interfaces" }
  ],
  "count": 37,
  "hasMore": true
}`,

  pagePagination: `<SeverInfinityList<Product>
  endpoint="/products"
  params={await searchParams}
  pageSize={24}
  pageParam="page"
  item={(product) => <ProductCard product={product} />}
/>`,

  manualPagination: `<SeverInfinityList<Article>
  endpoint="/articles"
  params={await searchParams}
  autoLoad={false}
  loadMoreLabel="Show more articles"
  item={(article) => <ArticleCard article={article} />}
/>`,

  infiniteScroll: `<SeverInfinityList<Product>
  endpoint="/products"
  params={await searchParams}
  rootMargin="300px 0px"
  threshold={0}
  autoLoad
  loadingMore={<p role="status">Loading more products…</p>}
  item={(product) => <ProductCard product={product} />}
/>`,

  search: `// app/products/page.tsx — Server Component
export default async function ProductsPage({ searchParams }: {
  searchParams: Promise<ServerListParams>;
}) {
  const params = await searchParams;
  const first = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] ?? "" : value ?? "";

  return (
    <>
      <form action="/products" method="get">
        <label htmlFor="q">Search products</label>
        <input id="q" name="q" defaultValue={first(params.q)} />
        <select name="category" defaultValue={first(params.category)}>
          <option value="">All categories</option>
          <option value="books">Books</option>
          <option value="music">Music</option>
        </select>
        <button type="submit">Apply</button>
      </form>

      <SeverInfinityList<Product>
        endpoint="/products"
        params={{ q: params.q, category: params.category }}
        item={(product) => <ProductCard product={product} />}
      />
    </>
  );
}`,

  customStates: `<SeverInfinityList<Product>
  endpoint="/products"
  params={await searchParams}
  fallback={<ProductGridSkeleton />}
  loadingMore={<span role="status">Loading another page…</span>}
  noDataMessage={<EmptyCatalog />}
  endMessage={<p>You reached the end of the catalog.</p>}
  loadMoreLabel="Load more products"
  retryLabel="Try navigation again"
  item={(product) => <ProductCard product={product} />}
/>`,

  customAdapter: `import type {
  ServerListResponseAdapter,
} from "@syrax_cold/syrax-tools/server";

interface Product { id: string; name: string }

const adaptProducts: ServerListResponseAdapter<Product> =
  (response) => {
    const payload = response as {
      data: Product[];
      meta: { total: number; nextPage: number | null };
    };

    return {
      results: payload.data,
      count: payload.meta.total,
      hasMore: payload.meta.nextPage !== null,
    };
  };`,

  requestManager: `<SeverInfinityList<Product>
  endpoint="https://api.example.com/products/"
  params={await searchParams}
  pageSize={24}
  serverTag={["products"]}
  revalidate={300}
  item={(product) => <ProductCard product={product} />}
/>;`,

  antu: `<SeverInfinityList<PublicationPost>
  endpoint="/datacity/publications/all/public/"
  host={process.env.BACKEND_URL}
  access={isAuthenticated}
  getAccessToken={getCurrentAccessToken}
  params={{ city: cityId, page }}
  pageSize={5}
  pageParam="page"
  serverTag={[CITY_PUBLICATION_CACHE_TAG(cityId)]}
  item={(post) => (
    <CityPostCard
      city_id={cityId}
      currentUser={currentUser}
      postAuthorProfileId={post.created_by_profile?.profile_public_id ?? null}
      repostsCount={post.reposts_count}
      isReposted={post.is_reposted}
      {...mapCityPublicationToCardProps(post)}
    />
  )}
  noDataMessage={<GenericEmptyState title="Aún no hay publicaciones" />}
  endMessage={<p>¡Estás al día!</p>}
/>`,

  styles: `/* Consumer layer declared after the package layers. */
@layer app {
  .product-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    gap: 1.25rem;
  }

  .product-list-item {
    min-width: 0;
  }
}

<SeverInfinityList<Product>
  endpoint="/products"
  params={await searchParams}
  listClassName="product-list"
  itemWrapperClassName="product-list-item"
  item={(product) => <ProductCard product={product} />}
/>`,

  grid: `<SeverInfinityList<Product>
  endpoint="/products"
  params={await searchParams}
  listClassName="catalog-grid"
  itemWrapperClassName="catalog-grid-item"
  item={(product) => <ProductCard product={product} />}
/>`,

} as const;

export type ListExampleKey = keyof typeof listExamples;

