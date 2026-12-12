export default function ThemingPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Theming
        </span>

        <h1>Theming</h1>

        <p>
          Syrax UI components can be visually customized by
          overriding CSS variables in your application.
        </p>
      </header>

      <section className="preview-section">
        <h2>Example</h2>

        <pre className="code-block">
          <code>{`:root {
  --syrax-primary: #2563eb;
  --syrax-primary-foreground: #ffffff;
  --syrax-primary-hover: #1d4ed8;

  --syrax-secondary: #dbeafe;
  --syrax-secondary-foreground: #1e3a8a;
  --syrax-secondary-hover: #bfdbfe;

  --syrax-border: #cbd5e1;
  --syrax-ring: #60a5fa;
  --syrax-radius: 0.75rem;
}`}</code>
        </pre>
      </section>

      <section className="preview-section">
        <h2>Supported tokens</h2>

        <div className="table-wrapper">
          <table className="props-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Purpose</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>--syrax-primary</td>
                <td>Primary action background</td>
              </tr>
              <tr>
                <td>--syrax-primary-foreground</td>
                <td>Primary action text color</td>
              </tr>
              <tr>
                <td>--syrax-primary-hover</td>
                <td>Primary action hover color</td>
              </tr>
              <tr>
                <td>--syrax-secondary</td>
                <td>Secondary action background</td>
              </tr>
              <tr>
                <td>--syrax-border</td>
                <td>Border color</td>
              </tr>
              <tr>
                <td>--syrax-ring</td>
                <td>Focus ring color</td>
              </tr>
              <tr>
                <td>--syrax-radius</td>
                <td>Border radius</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}