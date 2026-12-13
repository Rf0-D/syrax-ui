export default function IntroductionPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Introduction
        </span>

        <h1>Introduction</h1>

        <p>
          Syrax is a native-first ecosystem of reusable
          React components and development tools focused
          on simplicity, accessibility, modularity and
          customization.
        </p>
      </header>

      <section className="preview-section">
        <h2>What is Syrax?</h2>

        <p className="description">
          Syrax provides reusable building blocks for
          React and Next.js applications while prioritizing
          native browser capabilities, predictable APIs
          and minimal external dependencies.
        </p>

        <p className="description">
          The ecosystem is organized into independent
          packages that can be used separately or together,
          depending on the requirements of your application.
        </p>
      </section>

      <section className="preview-section">
        <h2>Packages</h2>

        <div className="table-wrapper">
          <table className="props-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  <code>@cold/syrax-ui</code>
                </td>
                <td>
                  Reusable visual components and
                  a customizable design system.
                </td>
              </tr>

              <tr>
                <td>
                  <code>@cold/syrax-tools</code>
                </td>
                <td>
                  Reusable development tools,
                  application utilities and
                  infrastructure.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="preview-section">
        <h2>Syrax UI</h2>

        <p className="description">
          Syrax UI provides accessible React components
          with predefined visual styles, configurable
          variants and CSS design tokens.
        </p>

        <p className="description">
          Components are designed to remain independent
          from application business logic and allow
          developers to extend their appearance through
          custom classes and CSS variables.
        </p>
      </section>

      <section className="preview-section">
        <h2>Syrax Tools</h2>

        <p className="description">
          Syrax Tools provides reusable functionality
          beyond traditional visual components.
        </p>

        <p className="description">
          It currently includes server-side request
          management, infinite list rendering and
          pagination adapters for supported Next.js
          environments.
        </p>

        <p className="description">
          Tools is designed to grow with additional
          server-side and client-side utilities without
          depending on Syrax UI.
        </p>
      </section>

      <section className="preview-section">
        <h2>Core principles</h2>

        <div className="table-wrapper">
          <table className="props-table">
            <thead>
              <tr>
                <th>Principle</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Native First</td>
                <td>
                  Prioritize native HTML semantics and
                  browser capabilities.
                </td>
              </tr>

              <tr>
                <td>Accessible</td>
                <td>
                  Respect keyboard navigation,
                  native interaction and ARIA semantics.
                </td>
              </tr>

              <tr>
                <td>Customizable</td>
                <td>
                  Provide default styles without
                  imposing a fixed visual identity.
                </td>
              </tr>

              <tr>
                <td>Modular</td>
                <td>
                  Keep packages and functionality
                  independently maintainable.
                </td>
              </tr>

              <tr>
                <td>Reusable</td>
                <td>
                  Separate reusable functionality
                  from application business logic.
                </td>
              </tr>

              <tr>
                <td>Composable</td>
                <td>
                  Favor composition over unnecessary
                  abstractions.
                </td>
              </tr>

              <tr>
                <td>Type Safe</td>
                <td>
                  Provide strongly typed and predictable
                  public APIs.
                </td>
              </tr>

              <tr>
                <td>Minimal Dependencies</td>
                <td>
                  Avoid external dependencies without
                  a concrete technical justification.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="preview-section">
        <h2>Development status</h2>

        <p className="description">
          Syrax is currently under active development.
          Both packages are maintained in a shared
          monorepo and are not yet publicly available
          through npm.
        </p>

        <p className="description">
          Public APIs may evolve as components and
          tools are implemented, tested and validated
          before their first public release.
        </p>
      </section>
    </article>
  );
}
