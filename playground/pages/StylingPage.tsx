import { LegacyCodeBlock } from "../components/documentation";

export default function StylingPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Styling
        </span>

        <h1>Styling</h1>

        <p>
          Syrax provides default visual styles while
          allowing developers to maintain control
          over their application's appearance.
        </p>
      </header>

      <section className="preview-section">
        <h2>Styling architecture</h2>

        <p className="description">
          Each Syrax package maintains its own
          independent stylesheet.
        </p>

        <div className="table-wrapper">
          <table className="props-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Implementation</th>
                <th>Distribution</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Syrax UI</td>
                <td>Tailwind CSS v4</td>
                <td>Compiled CSS</td>
              </tr>

              <tr>
                <td>Syrax Tools</td>
                <td>Native CSS</td>
                <td>Compiled CSS</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="preview-section">
        <h2>Syrax UI</h2>

        <p className="description">
          Syrax UI uses Tailwind CSS internally
          to generate its component styles.
        </p>

        <p className="description">
          Internal utility classes use the syrax:
          prefix to reduce naming conflicts with
          application styles.
        </p>

        <LegacyCodeBlock
          code={`syrax:inline-flex
syrax:items-center
syrax:justify-center`}
          language="text"
        />

        <p className="description">
          Consumers do not need to install or configure
          Tailwind CSS to use the compiled styles.
          Syrax UI does not include Tailwind Preflight.
        </p>
      </section>

      <section className="preview-section">
        <h2>Syrax Tools</h2>

        <p className="description">
          Syrax Tools uses native CSS for tools
          that provide visual interfaces.
        </p>

        <p className="description">
          Its stylesheet is independent from
          Syrax UI and does not require a CSS framework.
        </p>

        <LegacyCodeBlock
          code={`syrax-tools-list
syrax-tools-list-items
syrax-tools-spinner`}
          language="text"
        />
      </section>

      <section className="preview-section">
        <h2>Global stylesheet imports</h2>

        <p className="description">
          Stylesheets should be imported once at the
          application entry point or root layout.
        </p>

        <LegacyCodeBlock
          code={`import "@syrax_cold/syrax-ui/styles.css";
import "@syrax_cold/syrax-tools/styles.css";`}
          language="typescript"
        />

        <p className="description">
          Repeated stylesheet imports are not required
          when using individual components.
        </p>
      </section>

      <section className="preview-section">
        <h2>CSS cascade layers</h2>

        <p className="description">
          Syrax organizes its styles into named CSS
          cascade layers to support predictable
          customization.
        </p>

        <div className="table-wrapper">
          <table className="props-table">
            <thead>
              <tr>
                <th>Layer</th>
                <th>Purpose</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>syrax-ui-theme</td>
                <td>UI theme variables and tokens</td>
              </tr>

              <tr>
                <td>syrax-ui-components</td>
                <td>Default UI component styles</td>
              </tr>

              <tr>
                <td>syrax-tools-theme</td>
                <td>Tools theme variables and tokens</td>
              </tr>

              <tr>
                <td>syrax-tools-components</td>
                <td>Default visual tool styles</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="preview-section">
        <h2>Style precedence</h2>

        <p className="description">
          Normal application CSS declarations outside
          cascade layers take precedence over normal
          declarations inside Syrax layers.
        </p>

        <p className="description">
          When application styles also use cascade layers,
          precedence depends on the established layer order.
        </p>

        <LegacyCodeBlock
          code={`@layer syrax-ui-theme,
       syrax-ui-components,
       syrax-tools-theme,
       syrax-tools-components,
       application;`}
          language="css"
        />

        <p className="description">
          Declare the desired layer order before the
          corresponding layers are first registered.
          Important declarations follow different
          cascade precedence rules.
        </p>
      </section>

      <section className="preview-section">
        <h2>Default styling, not enforced styling</h2>

        <p className="description">
          Syrax provides a visual foundation rather than
          a mandatory visual identity.
        </p>

        <p className="description">
          Developers can combine default component styles
          with application-specific CSS, design tokens
          and supported external styling frameworks.
        </p>
      </section>
    </article>
  );
}
