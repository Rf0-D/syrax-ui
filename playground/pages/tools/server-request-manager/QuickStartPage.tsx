import {
  DocsLayout,
  DocsPage,
  DocsSection,
  DocsCode,
  DocsCallout,
  DocsPagination,
} from "../../../components/documentation";

/* ========================================
   Documentation examples
   ======================================== */

const installExample =
  "npm install @syrax_cold/syrax-tools";

const environmentExample =
  "SYRAX_SERVER_BASE_URL=https://api.example.com";

const configExample = `import "server-only";

import {
  configureServerRequests,
} from "@syrax_cold/syrax-tools/server";

const baseURL = process.env.BACKEND_URL;

if (!baseURL) {
  throw new Error("BACKEND_URL is required.");
}

export const serverRequests =
  configureServerRequests({
    baseURL,
    defaultCache: false,
  });`;

const requestExample = `import {
  serverRequests,
} from "@/lib/syrax/server";

interface User {
  id: number;
  name: string;
}

export default async function UsersPage() {
  const response =
    await serverRequests.get<User[]>(
      "/users/"
    );

  const users = response.data ?? [];

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
    </div>
  );
}`;

const queryExample = `const response =
  await serverRequests.get(
    "/publications/",
    {
      params: {
        page: 1,
        page_size: 10,
        status: "published",
      },
    }
  );`;

const cacheExample = `const response =
  await serverRequests.get(
    "/publications/",
    {
      cache: true,

      next: {
        tags: ["PUBLICATIONS"],
        revalidate: 60,
      },
    }
  );`;

const wrapperExample = `import {
  SeverInfinityList,
} from "@syrax_cold/syrax-tools/server";

import {
  serverRequests,
} from "@/lib/syrax/server";

interface Publication {
  id: number;
  title: string;
}

interface PageProps {
  searchParams: Promise<
    Record<string, string | string[] | undefined>
  >;
}

export default async function Page({
  searchParams,
}: PageProps) {
  return (
    <SeverInfinityList<Publication>
      endpoint="/publications/"
      requestManager={serverRequests}
      params={await searchParams}
      pageSize={5}
      item={(post) => (
        <article>
          <h2>{post.title}</h2>
        </article>
      )}
    />
  );
}`;

/* ========================================
   Quick Start
   ======================================== */

export default function QuickStartPage() {
  return (
    <DocsLayout pageKey="server-request-quick-start">
      <DocsPage
        title="Quick Start"
        breadcrumb="Tools / ServerRequestManager / Quick Start"
        description="Configure ServerRequestManager and execute your first server-side HTTP request."
      >
        <DocsSection
          id="installation"
          title="1. Installation"
        >
          <p>
            Install Syrax UI in your Next.js
            application when the package is
            available in your registry.
          </p>

          <DocsCode
            language="bash"
            code={installExample}
          />
        </DocsSection>

        <DocsSection
          id="environment"
          title="2. Environment variables"
        >
          <p>
            Configure your backend URL
            as a private environment variable.
          </p>

          <DocsCode
            language="text"
            filename=".env.local"
            code={environmentExample}
          />

          <DocsCallout variant="tip">
            <p>
              Use private environment variables
              for backend configuration.
              Avoid exposing private credentials
              through NEXT_PUBLIC variables.
            </p>
          </DocsCallout>
        </DocsSection>

        <DocsSection
          id="configuration"
          title="3. Configure the manager"
        >
          <p>
            Create a shared server-only module
            that can be reused by your
            application.
          </p>

          <DocsCode
            language="typescript"
            filename="lib/syrax/server.ts"
            code={configExample}
          />
        </DocsSection>

        <DocsSection
          id="first-request"
          title="4. Execute your first request"
        >
          <p>
            Import the configured manager
            inside a Server Component
            and call its get method.
          </p>

          <DocsCode
            language="tsx"
            filename="app/users/page.tsx"
            code={requestExample}
          />

          <p>
            This example assumes that the
            backend returns an array of users.
            The generic type describes the
            expected response structure but
            does not validate it at runtime.
          </p>
        </DocsSection>

        <DocsSection
          id="query-parameters"
          title="5. Query parameters"
        >
          <p>
            Pass query parameters through
            the params option instead of
            manually constructing query strings.
          </p>

          <DocsCode
            language="typescript"
            code={queryExample}
          />
        </DocsSection>

        <DocsSection
          id="cache"
          title="6. Enable caching"
        >
          <p>
            Public GET requests can use the
            Next.js Data Cache, cache tags
            and time-based revalidation.
          </p>

          <DocsCode
            language="typescript"
            code={cacheExample}
          />

          <DocsCallout variant="info">
            <p>
              Authenticated requests and
              mutations use no-store.
            </p>
          </DocsCallout>
        </DocsSection>

        <DocsSection
          id="wrapper-integration"
          title="7. Use with infinite lists"
        >
          <p>
            The same manager can be reused
            by SeverInfinityList
            to retrieve paginated records.
          </p>

          <DocsCode
            language="tsx"
            filename="app/publications/page.tsx"
            code={wrapperExample}
          />

          <p>
            The wrapper automatically
            handles pagination parameters,
            response normalization and
            accumulated rendering.
          </p>
        </DocsSection>

        <DocsPagination
          previous={{
            title: "Overview",
            href: "#/tools/server-request-manager",
          }}
          next={{
            title: "API Reference",
            href: "#/tools/server-request-manager/api-reference",
          }}
        />
      </DocsPage>
    </DocsLayout>
  );
}
