import { SeverInfinityList } from "@syrax_cold/syrax-tools/server";

interface Item {
  id: number;
  label: string;
}

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const items: Item[] = Array.from({ length: 5 }, (_, index) => ({
  id: index + 1,
  label: `Manual item ${index + 1}`,
}));

export const dynamic = "force-dynamic";

export default async function ManualPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <main>
      <h1>Manual pagination fixture</h1>
      <SeverInfinityList<Item>
        endpoint="/manual-items"
        params={params}
        pageSize={2}
        autoLoad={false}
        resetOnRefresh
        fetcher={async ({ page, pageSize }) => {
          const start = (page - 1) * pageSize;
          const results = items.slice(start, start + pageSize);

          return {
            results,
            count: items.length,
            hasMore: start + results.length < items.length,
          };
        }}
        item={(item) => (
          <article data-testid={`manual-item-${item.id}`}>{item.label}</article>
        )}
        endMessage={<p data-testid="manual-end">Manual end of list</p>}
      />
    </main>
  );
}
