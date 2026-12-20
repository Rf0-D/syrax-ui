import {
  SeverInfinityList,
  createServerRequestManager,
  djangoPaginationAdapter,
} from "@syrax_cold/syrax-tools/server";

interface Item { id: number; label: string }

const requests = createServerRequestManager({ baseURL: "https://example.test" });

export const dynamic = "force-dynamic";

export default function Page() {
  const adapted = djangoPaginationAdapter<Item>({
    count: 1,
    next: null,
    previous: null,
    results: [{ id: 1, label: "Adapter result" }],
  });

  return (
    <main data-manager-ready={typeof requests.get === "function"}>
      <SeverInfinityList<Item>
        endpoint="/fixture-items"
        pageSize={2}
        autoLoad={false}
        fetcher={async ({ page, pageSize }) => ({
          results: [
            { id: page * 10, label: `Page ${page}, size ${pageSize}` },
            ...adapted.results,
          ],
          count: 2,
          hasMore: false,
        })}
        item={(item) => <article>{item.label}</article>}
      />
    </main>
  );
}
