import { Button } from "@syrax_cold/syrax/ui";
import {
  SeverInfinityList,
  createServerListSearchParams,
} from "@syrax_cold/syrax/server";

interface Item { id: number; label: string }

export const dynamic = "force-dynamic";

export default function Page() {
  const query = createServerListSearchParams({ category: "fixture" });

  return (
    <main>
      <Button className="consumer-button">Complete UI</Button>
      <SeverInfinityList<Item>
        endpoint="/fixture-items"
        params={{ category: query.get("category") ?? undefined }}
        fetcher={async ({ page }) => ({
          results: [{ id: page, label: `Complete page ${page}` }],
          count: 1,
          hasMore: false,
        })}
        item={(item) => <article>{item.label}</article>}
      />
    </main>
  );
}
