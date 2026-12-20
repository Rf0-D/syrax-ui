import { SeverInfinityList } from "@syrax_cold/syrax-tools/server";

interface Item { id: number; label: string }
interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const dynamic = "force-dynamic";

export default async function ZeroConfigPage({ searchParams }: PageProps) {
  const baseURL = process.env.SYRAX_TEST_BASE_URL;
  if (!baseURL) throw new Error("SYRAX_TEST_BASE_URL is required.");

  return (
    <main>
      <SeverInfinityList<Item>
        endpoint={`${baseURL}/api/items`}
        params={await searchParams}
        pageSize={2}
        autoLoad={false}
        serverTag={["fixture-items"]}
        revalidate={60}
        item={(item) => <article data-testid={`zero-item-${item.id}`}>{item.label}</article>}
      />
    </main>
  );
}
