import { LegacyCodeBlock } from "../components/documentation";

export default function InstallationPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Installation
        </span>

        <h1>Installation</h1>

        <p>
          Syrax provides independent packages that can
          be installed separately or together, depending
          on the requirements of your application.
        </p>
      </header>

      <section className="preview-section">
        <h2>Development status</h2>

        <p className="description">
          Syrax packages are currently private and
          unpublished.
        </p>

        <p className="description">
          The npm installation commands below describe
          the intended installation process after the
          public release.
        </p>
      </section>

      <section className="preview-section">
        <h2>Install Syrax UI</h2>

        <p className="description">
          Install Syrax UI to use reusable visual
          components and its design system.
        </p>

        <LegacyCodeBlock
          code="npm install @cold/syrax-ui"
          language="bash"
        />
      </section>

      <section className="preview-section">
        <h2>Install Syrax Tools</h2>

        <p className="description">
          Install Syrax Tools to use reusable development
          utilities and supported server-side functionality.
        </p>

        <LegacyCodeBlock
          code="npm install @cold/syrax-tools"
          language="bash"
        />
      </section>

      <section className="preview-section">
        <h2>Install both packages</h2>

        <LegacyCodeBlock
          code="npm install @cold/syrax-ui @cold/syrax-tools"
          language="bash"
        />

        <p className="description">
          Neither package requires the other.
        </p>
      </section>

      <section className="preview-section">
        <h2>Import styles once</h2>

        <p className="description">
          Import the required compiled stylesheets once
          at the application level. Individual components
          do not require repeated stylesheet imports.
        </p>

        <LegacyCodeBlock
          code={`import "@cold/syrax-ui/styles.css";
import "@cold/syrax-tools/styles.css";`}
          language="typescript"
        />

        <p className="description">
          Only import the stylesheets required by your
          application. Non-visual tools such as
          ServerRequestManager do not require CSS.
        </p>
      </section>

      <section className="preview-section">
        <h2>React with Vite</h2>

        <p className="description">
          In a React application using Vite, import the
          required stylesheets in the application entry
          point, typically src/main.tsx.
        </p>

        <LegacyCodeBlock
          code={`// src/main.tsx

import "@cold/syrax-ui/styles.css";
import "@cold/syrax-tools/styles.css";

import "./index.css";`}
          language="tsx"
        />
      </section>

      <section className="preview-section">
        <h2>Next.js App Router</h2>

        <p className="description">
          In a Next.js application using the App Router,
          import the required global stylesheets in
          the root layout.
        </p>

        <LegacyCodeBlock
          code={`// app/layout.tsx

import "@cold/syrax-ui/styles.css";
import "@cold/syrax-tools/styles.css";

import "./globals.css";`}
          language="tsx"
        />
      </section>

      <section className="preview-section">
        <h2>Use a UI component</h2>

        <p className="description">
          Once the stylesheet has been loaded,
          components can be imported independently
          throughout your application.
        </p>

        <LegacyCodeBlock
          code={`import { Button } from "@cold/syrax-ui";

export default function App() {
  return (
    <Button variant="primary">
      Save
    </Button>
  );
}`}
          language="tsx"
        />
      </section>

      <section className="preview-section">
        <h2>Use a server tool</h2>

        <p className="description">
          Server utilities must be used within a
          compatible server environment and must
          not be imported into client-only modules.
        </p>

        <LegacyCodeBlock
          code={`import {
  createServerRequestManager,
} from "@cold/syrax-tools/server";

export const serverRequests =
  createServerRequestManager({
    baseURL: process.env.API_URL!,
  });`}
          language="typescript"
        />
      </section>

      <section className="preview-section">
        <h2>Local development and testing</h2>

        <p className="description">
          Before the public release, developers with
          access to the Syrax repository can build
          and package the workspaces locally.
        </p>

        <LegacyCodeBlock
          code={`npm ci --include=dev
npm run build

npm pack -w @cold/syrax-ui
npm pack -w @cold/syrax-tools`}
          language="bash"
        />

        <p className="description">
          The generated tarballs can be installed in
          external applications without publishing
          the packages to a public registry.
        </p>
      </section>
    </article>
  );
}
