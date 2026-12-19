import { LegacyCodeBlock } from "../components/documentation";

const uiTokens = [
  ["--syrax-primary", "Primary action background"],
  ["--syrax-primary-foreground", "Primary action text"],
  ["--syrax-primary-hover", "Primary hover background"],

  ["--syrax-secondary", "Secondary action background"],
  ["--syrax-secondary-foreground", "Secondary action text"],
  ["--syrax-secondary-hover", "Secondary hover background"],

  ["--syrax-destructive", "Destructive action background"],
  ["--syrax-destructive-foreground", "Destructive action text"],
  ["--syrax-destructive-hover", "Destructive hover background"],

  ["--syrax-background", "Base background"],
  ["--syrax-foreground", "Base foreground"],
  ["--syrax-muted", "Muted background"],
  ["--syrax-muted-foreground", "Muted foreground"],

  ["--syrax-border", "Border color"],
  ["--syrax-ring", "Focus indicator color"],
  ["--syrax-radius", "Base border radius"],
  ["--syrax-transition-duration", "Transition duration"],

  ["--syrax-card", "Card background"],
  ["--syrax-card-foreground", "Card foreground"],
  ["--syrax-card-radius", "Card border radius"],
  ["--syrax-card-shadow", "Card shadow"],

  ["--syrax-dialog-background", "Dialog background"],
  ["--syrax-dialog-foreground", "Dialog foreground"],
  ["--syrax-dialog-border", "Dialog border color"],
  ["--syrax-dialog-radius", "Dialog border radius"],
  ["--syrax-dialog-backdrop", "Dialog backdrop color"],
  ["--syrax-dialog-shadow", "Dialog shadow"],

  ["--syrax-dialog-width-sm", "Small dialog width"],
  ["--syrax-dialog-width-md", "Medium dialog width"],
  ["--syrax-dialog-width-lg", "Large dialog width"],
  ["--syrax-dialog-width-xl", "Extra-large dialog width"],

  ["--syrax-dropdown-background", "Dropdown background"],
  ["--syrax-dropdown-foreground", "Dropdown foreground"],
  ["--syrax-dropdown-border", "Dropdown border color"],
  ["--syrax-dropdown-radius", "Dropdown border radius"],
  ["--syrax-dropdown-item-radius", "Dropdown item radius"],
  ["--syrax-dropdown-hover", "Dropdown hover background"],
  ["--syrax-dropdown-shadow", "Dropdown shadow"],
  ["--syrax-dropdown-min-width", "Dropdown minimum width"],
  ["--syrax-dropdown-max-width", "Dropdown maximum width"],
] as const;

const toolsTokens = [
  ["--syrax-tools-foreground", "Default foreground"],
  ["--syrax-tools-muted", "Muted background"],
  ["--syrax-tools-muted-foreground", "Muted foreground"],
  ["--syrax-tools-border", "Border color"],
  ["--syrax-tools-ring", "Focus indicator color"],

  ["--syrax-tools-font-size", "Base font size"],
  ["--syrax-tools-line-height", "Base line height"],
  ["--syrax-tools-radius", "Border radius"],

  ["--syrax-tools-spacing-1", "Spacing scale: 0.25rem"],
  ["--syrax-tools-spacing-2", "Spacing scale: 0.5rem"],
  ["--syrax-tools-spacing-3", "Spacing scale: 0.75rem"],
  ["--syrax-tools-spacing-4", "Spacing scale: 1rem"],
  ["--syrax-tools-spacing-6", "Spacing scale: 1.5rem"],
  ["--syrax-tools-spacing-8", "Spacing scale: 2rem"],

  ["--syrax-tools-spinner-size", "Spinner dimensions"],
  ["--syrax-tools-spinner-width", "Spinner border width"],
  ["--syrax-tools-spinner-duration", "Spinner animation duration"],
] as const;

function TokenTable({
  tokens,
}: {
  tokens: readonly (readonly [string, string])[];
}) {
  return (
    <div className="table-wrapper">
      <table className="props-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Purpose</th>
          </tr>
        </thead>

        <tbody>
          {tokens.map(([token, purpose]) => (
            <tr key={token}>
              <td>
                <code>{token}</code>
              </td>
              <td>{purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ThemingPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Theming
        </span>

        <h1>Theming</h1>

        <p>
          Customize the visual appearance of Syrax
          through native CSS custom properties.
        </p>
      </header>

      <section className="preview-section">
        <h2>Independent design tokens</h2>

        <p className="description">
          Each Syrax package maintains its own
          design tokens and naming convention.
        </p>

        <div className="table-wrapper">
          <table className="props-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Token prefix</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Syrax UI</td>
                <td>
                  <code>--syrax-</code>
                </td>
              </tr>

              <tr>
                <td>Syrax Tools</td>
                <td>
                  <code>--syrax-tools-</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="preview-section">
        <h2>Global theme</h2>

        <p className="description">
          Override design tokens in your application's
          stylesheet to customize components globally.
        </p>

        <LegacyCodeBlock
          code={`:root {
  --syrax-primary: #2563eb;
  --syrax-primary-foreground: #ffffff;
  --syrax-primary-hover: #1d4ed8;

  --syrax-secondary: #dbeafe;
  --syrax-secondary-foreground: #1e3a8a;
  --syrax-secondary-hover: #bfdbfe;

  --syrax-border: #cbd5e1;
  --syrax-ring: #60a5fa;
  --syrax-radius: 0.75rem;

  --syrax-tools-border: #cbd5e1;
  --syrax-tools-ring: #60a5fa;
  --syrax-tools-radius: 0.75rem;
  --syrax-tools-spinner-size: 1.5rem;
}`}
          language="css"
        />
      </section>

      <section className="preview-section">
        <h2>Scoped themes</h2>

        <p className="description">
          CSS custom properties can be defined on a
          specific element or container to customize
          only that part of the application.
        </p>

        <LegacyCodeBlock
          code={`.custom-theme {
  --syrax-primary: #7c3aed;
  --syrax-primary-foreground: #ffffff;
  --syrax-primary-hover: #6d28d9;
  --syrax-radius: 1rem;
}`}
          language="css"
        />

        <LegacyCodeBlock
          code={`<section className="custom-theme">
  <Button variant="primary">
    Save changes
  </Button>
</section>`}
          language="tsx"
        />

        <p className="description">
          Components inside the container inherit
          the overridden tokens while the rest of
          the application retains its existing theme.
        </p>
      </section>

      <section className="preview-section">
        <h2>Light and dark themes</h2>

        <p className="description">
          Applications can define theme-specific token
          values using CSS selectors such as data-theme.
        </p>

        <LegacyCodeBlock
          code={`[data-theme="light"] {
  --syrax-background: #ffffff;
  --syrax-foreground: #18181b;
  --syrax-border: #d4d4d8;
}

[data-theme="dark"] {
  --syrax-background: #18181b;
  --syrax-foreground: #fafafa;
  --syrax-border: #3f3f46;
}`}
          language="css"
        />

        <p className="description">
          Syrax Tools also provides built-in theme
          values based on prefers-color-scheme,
          data-theme attributes and light or dark classes.
        </p>

        <LegacyCodeBlock
          code={`<main data-theme="dark">
  {/* Application content */}
</main>`}
          language="tsx"
        />
      </section>

      <section className="preview-section">
        <h2>Component states</h2>

        <p className="description">
          When customizing colors, consider related
          interaction states such as hover and focus.
        </p>

        <LegacyCodeBlock
          code={`.brand-button {
  --syrax-primary: #2563eb;
  --syrax-primary-foreground: #ffffff;
  --syrax-primary-hover: #1d4ed8;
  --syrax-ring: #60a5fa;
}`}
          language="css"
        />

        <p className="description">
          Using design tokens allows components to retain
          their predefined state-specific styling while
          adopting application-specific colors.
        </p>
      </section>

      <section className="preview-section">
        <h2>Syrax UI tokens</h2>

        <TokenTable tokens={uiTokens} />
      </section>

      <section className="preview-section">
        <h2>Syrax Tools tokens</h2>

        <TokenTable tokens={toolsTokens} />
      </section>
    </article>
  );
}
