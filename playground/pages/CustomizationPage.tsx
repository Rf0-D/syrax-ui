import { Button } from "@syrax_cold/syrax-ui";
import { LegacyCodeBlock } from "../components/documentation";

export default function CustomizationPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Customization
        </span>

        <h1>Customization</h1>

        <p>
          Extend the appearance of Syrax components
          using custom classes, design tokens and
          native CSS.
        </p>
      </header>

      <section className="preview-section">
        <h2>Default styling, not enforced styling</h2>

        <p className="description">
          Syrax components provide default styles
          that can be extended or overridden by
          the consuming application.
        </p>

        <p className="description">
          Customization is additive by default.
          Properties that are not overridden retain
          their existing component styles.
        </p>
      </section>

      <section className="preview-section">
        <h2>Using className</h2>

        <p className="description">
          Use the className property to add custom
          classes to supported components.
        </p>

        <LegacyCodeBlock
          code={`import { Button } from "@syrax_cold/syrax-ui";

<Button className="custom-button">
  Save changes
</Button>`}
          language="tsx"
        />

        <LegacyCodeBlock
          code={`.custom-button {
  border-radius: 999px;
  padding-inline: 2rem;
  font-weight: 700;
}`}
          language="css"
        />
      </section>

      <section className="preview-section">
        <h2>Live example</h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            paddingBlock: "1rem",
          }}
        >
          <Button variant="primary">
            Default
          </Button>

          <Button
            variant="primary"
            className="docs-syrax-custom-button"
          >
            Customized
          </Button>
        </div>

        <p className="description">
          Both buttons use the same variant.
          The customized button overrides its
          border radius, horizontal padding
          and font weight.
        </p>

        <div className="table-wrapper">
          <table className="props-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Style source</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Background</td>
                <td>Syrax</td>
              </tr>

              <tr>
                <td>Text color</td>
                <td>Syrax</td>
              </tr>

              <tr>
                <td>Border radius</td>
                <td>Application</td>
              </tr>

              <tr>
                <td>Horizontal padding</td>
                <td>Application</td>
              </tr>

              <tr>
                <td>Font weight</td>
                <td>Application</td>
              </tr>

              <tr>
                <td>Focus indicator</td>
                <td>Syrax</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="preview-section">
        <h2>Class composition and precedence</h2>

        <p className="description">
          Syrax combines its default classes with
          the classes provided by the consumer.
        </p>

        <p className="description">
          The order of classes in an HTML class
          attribute does not determine CSS precedence.
          Conflicts are resolved by the browser
          through the CSS cascade.
        </p>

        <p className="description">
          Normal application declarations outside
          cascade layers can override normal
          declarations inside Syrax layers without
          removing the original component classes.
        </p>
      </section>

      <section className="preview-section">
        <h2>Using Tailwind CSS</h2>

        <p className="description">
          Applications with their own Tailwind CSS
          configuration can provide utility classes
          through className.
        </p>

        <LegacyCodeBlock
          code={`<Button
  variant="primary"
  className="rounded-full px-8 font-bold"
>
  Save changes
</Button>`}
          language="tsx"
        />

        <p className="description">
          For predictable precedence with Tailwind CSS v4,
          establish the application layer order before
          loading the stylesheets.
        </p>

        <LegacyCodeBlock
          code={`@layer theme, base,
       syrax-ui-theme,
       syrax-ui-components,
       syrax-tools-theme,
       syrax-tools-components,
       components, utilities;

@import "@syrax_cold/syrax-ui/styles.css";
@import "@syrax_cold/syrax-tools/styles.css";
@import "tailwindcss";`}
          language="css"
        />

        <p className="description">
          Import only the packages used by your
          application and avoid loading their
          stylesheets again from JavaScript.
        </p>

        <p className="description">
          Utility classes must be generated by the
          consuming application's Tailwind CSS setup.
          The example requires validation in the
          application's build environment.
        </p>
      </section>

      <section className="preview-section">
        <h2>Customizing component states</h2>

        <p className="description">
          Design tokens are recommended when
          customizing colors while preserving
          the default interaction states.
        </p>

        <LegacyCodeBlock
          code={`.brand-button {
  --syrax-primary: #7c3aed;
  --syrax-primary-foreground: #ffffff;
  --syrax-primary-hover: #6d28d9;
}`}
          language="css"
        />

        <p className="description">
          When overriding visual properties directly,
          define related interaction states when needed.
        </p>

        <LegacyCodeBlock
          code={`.brand-button {
  background-color: #7c3aed;
  color: #ffffff;
}

.brand-button:hover:not(:disabled) {
  background-color: #6d28d9;
}`}
          language="css"
        />
      </section>

      <section className="preview-section">
        <h2>Customizing Syrax Tools</h2>

        <p className="description">
          Visual tools can expose separate class
          properties for their internal elements.
        </p>

        <p className="description">
          SeverInfinityList provides customization
          for its container, list and item wrappers.
        </p>

        <LegacyCodeBlock
          code={`<SeverInfinityList
  {...listProps}
  className="publications"
  listClassName="publications-grid"
  itemWrapperClassName="publication-item"
/>`}
          language="tsx"
        />

        <LegacyCodeBlock
          code={`.publications-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.5rem;
}

.publication-item {
  border-radius: 1rem;
}`}
          language="css"
        />

        <p className="description">
          In this example, listProps represents the
          required data source and rendering
          configuration of the list.
        </p>
      </section>

      <section className="preview-section">
        <h2>Accessibility and behavior</h2>

        <p className="description">
          Visual customization does not directly
          replace component logic or native semantics.
        </p>

        <p className="description">
          However, CSS can affect accessibility and
          interaction. Avoid unintentionally removing
          focus indicators, hiding interactive elements
          or disabling pointer interactions.
        </p>
      </section>
    </article>
  );
}
