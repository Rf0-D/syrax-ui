export default function ThemingPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Theming
        </span>

        <h1>Theming</h1>

        <p>
          UIX components can be visually customized by
          overriding CSS variables in your application.
        </p>
      </header>

      <section className="preview-section">
        <h2>Example</h2>

        <pre className="code-block">
          <code>{`:root {
  --uix-primary: #2563eb;
  --uix-primary-foreground: #ffffff;
  --uix-primary-hover: #1d4ed8;

  --uix-secondary: #dbeafe;
  --uix-secondary-foreground: #1e3a8a;
  --uix-secondary-hover: #bfdbfe;

  --uix-border: #cbd5e1;
  --uix-ring: #60a5fa;
  --uix-radius: 0.75rem;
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
                <td>--uix-primary</td>
                <td>Primary action background</td>
              </tr>
              <tr>
                <td>--uix-primary-foreground</td>
                <td>Primary action text color</td>
              </tr>
              <tr>
                <td>--uix-primary-hover</td>
                <td>Primary action hover color</td>
              </tr>
              <tr>
                <td>--uix-secondary</td>
                <td>Secondary action background</td>
              </tr>
              <tr>
                <td>--uix-border</td>
                <td>Border color</td>
              </tr>
              <tr>
                <td>--uix-ring</td>
                <td>Focus ring color</td>
              </tr>
              <tr>
                <td>--uix-radius</td>
                <td>Border radius</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}