import {
  DocsLayout,
  DocsPage,
  DocsSection,
  DocsCode,
  DocsCallout,
  DocsPagination,
} from "../../components/documentation";

const serverImportExample = `import {
  createServerRequestManager,
  configureServerRequests,
  SeverInfinityListWrapper,
} from "@cold/syrax-ui/server";`;

const componentImportExample = `import {
  Button,
  Input,
  Card,
  Dialog,
} from "@cold/syrax-ui";`;

export default function IntroductionPage() {
  return (
    <DocsLayout pageKey="tools-introduction">
      <DocsPage
        title="Syrax Tools"
        breadcrumb="Tools / Introduction"
        description="Application infrastructure built with native APIs, TypeScript and a server-first approach."
      >
        <DocsSection
          id="overview"
          title="Overview"
        >
          <p>
            Syrax Tools provides reusable
            application infrastructure beyond
            traditional visual components.
          </p>

          <p>
            Tools are designed to simplify
            common application responsibilities
            such as HTTP requests, authentication,
            pagination and data rendering.
          </p>
        </DocsSection>

        <DocsSection
          id="components-and-tools"
          title="Components vs Tools"
        >
          <p>
            Components focus on visual
            interfaces, accessibility and
            user interactions.
          </p>

          <DocsCode
            language="typescript"
            code={componentImportExample}
          />

          <p>
            Tools focus on application
            behavior, data management and
            reusable infrastructure.
          </p>

          <DocsCode
            language="typescript"
            code={serverImportExample}
          />
        </DocsSection>

        <DocsSection
          id="server-tools"
          title="Server Tools"
        >
          <p>
            Server Tools are designed for
            Next.js App Router applications.
            They execute server-side logic
            without exposing private
            configuration to the browser.
          </p>

          <h3>ServerRequestManager</h3>

          <p>
            A centralized HTTP request manager
            supporting authentication,
            native fetch, caching and
            error handling.
          </p>

          <p>
            <a href="#/tools/server-request-manager">
              Read ServerRequestManager documentation
            </a>
          </p>

          <h3>SeverInfinityListWrapper</h3>

          <p>
            A server-first infinite list that
            automatically retrieves paginated
            records and accumulates
            server-rendered content.
          </p>

          <p>
            <a href="#/tools/sever-infinity-list-wrapper">
              Read SeverInfinityListWrapper documentation
            </a>
          </p>
        </DocsSection>

        <DocsSection
          id="native-first"
          title="Native First"
        >
          <p>
            Syrax prioritizes native web
            platform APIs before introducing
            external dependencies.
          </p>

          <ul>
            <li>Native fetch for HTTP requests.</li>

            <li>
              IntersectionObserver for
              infinite scrolling.
            </li>

            <li>
              React Suspense for server
              loading states.
            </li>

            <li>
              URLSearchParams for query
              parameters.
            </li>
          </ul>
        </DocsSection>

        <DocsSection
          id="requirements"
          title="Requirements"
        >
          <p>
            Server Tools require a compatible
            Next.js application and must be
            imported from the server entry point.
          </p>

          <DocsCallout variant="warning">
            <p>
              Do not import server-only tools
              inside Client Components.
            </p>
          </DocsCallout>
        </DocsSection>

        <DocsSection
          id="roadmap"
          title="Upcoming tools"
        >
          <p>
            Client-side request management
            and reusable application hooks
            are planned for future releases.
          </p>
        </DocsSection>

        <DocsPagination
          next={{
            title: "ServerRequestManager",
            href: "#/tools/server-request-manager",
            description: "Server-side HTTP requests",
          }}
        />
      </DocsPage>
    </DocsLayout>
  );
}