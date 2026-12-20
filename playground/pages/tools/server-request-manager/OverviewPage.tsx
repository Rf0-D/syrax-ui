import {
  DocsLayout,
  DocsPage,
  DocsSection,
  DocsCode,
  DocsCallout,
  DocsPagination,
} from "../../../components/documentation";
/* ========================================
   Code examples
   ======================================== */

const installationCode = `npm install @syrax_cold/syrax-tools`;

const configurationCode = `import "server-only";

import {
  configureServerRequests,
} from "@syrax_cold/syrax-tools/server";

export const serverRequests =
  configureServerRequests({
    baseURL: process.env.API_URL!,
    defaultCache: false,
  });`;

const requestCode = `import {
  serverRequests,
} from "@/lib/syrax/server";

const response =
  await serverRequests.get<User[]>(
    "/users/"
  );

const users = response.data;`;

const cacheCode = `await serverRequests.get(
  "/publications/",
  {
    cache: true,

    next: {
      tags: ["PUBLICATIONS"],
      revalidate: 60,
    },
  }
);`;

const wrapperCode = `<SeverInfinityList<Publication>
  endpoint="/publications/"
  requestManager={serverRequests}
  params={await searchParams}
  pageSize={5}
  item={(publication) => (
    <PublicationCard
      post={publication}
    />
  )}
/>`;

/* ========================================
   Documentation page
   ======================================== */

export default function OverviewPage() {
  return (
    <DocsLayout pageKey="server-request-overview">
      <DocsPage
        title="ServerRequestManager"
        breadcrumb="Tools / Server / ServerRequestManager"
        description="Native server-side HTTP request management with configurable authentication, caching and backend connections."
      >
        <DocsSection
          id="overview"
          title="Overview"
        >
          <p>
            ServerRequestManager provides a
            centralized interface for executing
            HTTP requests on the server.
          </p>

          <p>
            It is designed for Next.js App Router
            applications and uses the native
            fetch API instead of external HTTP
            clients.
          </p>
        </DocsSection>

        <DocsSection
          id="features"
          title="Core features"
        >
          <ul>
            <li>
              Native HTTP requests.
            </li>

            <li>
              Server-side authentication.
            </li>

            <li>
              Next.js Data Cache integration.
            </li>

            <li>
              Cache tags and time-based
              revalidation.
            </li>

            <li>
              Multiple backend hosts.
            </li>

            <li>
              JSON and FormData request bodies.
            </li>

            <li>
              Type-safe response contracts.
            </li>

            <li>
              Configurable HTTP error handling.
            </li>
          </ul>
        </DocsSection>

        <DocsSection
          id="requirements"
          title="Requirements"
        >
          <p>
            ServerRequestManager is designed for
            server-side usage within a compatible
            Next.js application.
          </p>

          <DocsCallout
            variant="warning"
            title="Server-only tool"
          >
            <p>
              Do not import this module inside
              Client Components. Private tokens
              and backend configuration must
              remain on the server.
            </p>
          </DocsCallout>
        </DocsSection>

        <DocsSection
          id="installation"
          title="Installation"
        >
          <p>
            Server tools are available through
            the server entry point of Syrax UI.
            Install the package once it is available
            in your package registry.
          </p>

          <DocsCode
            language="bash"
            code={installationCode}
          />

          <p>
            During local development, you can
            install the package generated with
            npm pack instead.
          </p>
        </DocsSection>

        <DocsSection
          id="configuration"
          title="Configuration"
        >
          <p>
            Create a shared server-only module
            containing your backend configuration.
          </p>

          <DocsCode
            language="typescript"
            filename="lib/syrax/server.ts"
            code={configurationCode}
          />

          <DocsCallout variant="tip">
            <p>
              Reuse the same configured manager
              across your server-side modules.
              Resolve authentication tokens for
              each authenticated request.
            </p>
          </DocsCallout>
        </DocsSection>

        <DocsSection
          id="first-request"
          title="Your first request"
        >
          <p>
            Use the get method to retrieve
            resources from the configured backend.
          </p>

          <DocsCode
            language="typescript"
            code={requestCode}
          />

          <p>
            Responses contain the parsed data,
            HTTP status code, success status
            and response headers.
          </p>
        </DocsSection>

        <DocsSection
          id="caching"
          title="Caching"
        >
          <p>
            Public GET requests can use the
            Next.js Data Cache with cache tags
            and time-based revalidation.
          </p>

          <DocsCode
            language="typescript"
            code={cacheCode}
          />

          <DocsCallout
            variant="info"
            title="Authenticated requests"
          >
            <p>
              Authenticated requests and mutations
              use no-store in the current
              implementation.
            </p>
          </DocsCallout>
        </DocsSection>

        <DocsSection
          id="integration"
          title="Integration with Server Tools"
        >
          <p>
            ServerRequestManager is also the
            HTTP infrastructure used internally
            by SeverInfinityList.
          </p>

          <DocsCode
            language="tsx"
            code={wrapperCode}
          />

          <p>
            The wrapper manages pagination,
            requests, response normalization
            and infinite scroll.
          </p>
        </DocsSection>

        <DocsSection
          id="limitations"
          title="Current limitations"
        >
          <ul>
            <li>
              Mutations do not automatically
              invalidate cache tags.
            </li>

            <li>
              Authenticated requests cannot
              opt into the shared cache.
            </li>

            <li>
              Backend HTTP redirects are not
              automatically followed.
            </li>

            <li>
              The static documentation playground
              does not execute real server
              requests.
            </li>
          </ul>
        </DocsSection>
        <DocsPagination
          previous={{
            title: "Tools Introduction",
            href: "#/tools/introduction",
          }}
          next={{
            title: "Quick Start",
            href: "#/tools/server-request-manager/quick-start",
          }}
        />
      </DocsPage>
    </DocsLayout>
  );
}
