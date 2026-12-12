export default function InstallationPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Installation
        </span>

        <h1>Installation</h1>

        <p>
          Install Syrax UI from NPM and import both the
          component and the compiled stylesheet.
        </p>
      </header>

      <section className="preview-section">
        <h2>Install package</h2>

        <pre className="code-block">
          <code>npm install @cold/syrax-ui</code>
        </pre>
      </section>

      <section className="preview-section">
        <h2>Import styles</h2>

        <pre className="code-block">
          <code>{`import "@cold/syrax-ui/styles.css";`}</code>
        </pre>
      </section>

      <section className="preview-section">
        <h2>Use a component</h2>

        <pre className="code-block">
          <code>{`import { Button } from "@cold/syrax-ui";
import "@cold/syrax-ui/styles.css";

export default function App() {
  return <Button variant="primary">Save</Button>;
}`}</code>
        </pre>
      </section>
    </article>
  );
}