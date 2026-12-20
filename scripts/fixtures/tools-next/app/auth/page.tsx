import { SeverInfinityList } from "@syrax_cold/syrax-tools/server";

interface Item { id: number; label: string }

export const dynamic = "force-dynamic";

export default function AuthenticatedPage() {
  const baseURL = process.env.SYRAX_TEST_BASE_URL;
  if (!baseURL) throw new Error("SYRAX_TEST_BASE_URL is required.");

  return (
    <main>
      <SeverInfinityList<Item>
        endpoint={`${baseURL}/api/items?private=true`}
        access
        getAccessToken={async () => "fixture-token"}
        pageSize={3}
        item={(item) => <article data-testid={`auth-item-${item.id}`}>{item.label}</article>}
      />
    </main>
  );
}
