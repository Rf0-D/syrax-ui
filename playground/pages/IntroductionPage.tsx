export default function IntroductionPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Getting Started / Introduction
        </span>

        <h1>Introduction</h1>

        <p>
          Syrax UI is a native-first React component library
          focused on simplicity, accessibility and
          visual customization through CSS variables.
        </p>
      </header>

      <section className="preview-section">
        <h2>What is Syrax UI?</h2>
        <p className="description">
          Syrax UI is designed to provide reusable React
          components with minimal dependencies,
          predictable styling and a customizable design
          system.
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
                  Use native HTML semantics and browser
                  capabilities whenever possible.
                </td>
              </tr>
              <tr>
                <td>Accessible</td>
                <td>
                  Build components that respect keyboard
                  navigation and ARIA semantics.
                </td>
              </tr>
              <tr>
                <td>Customizable</td>
                <td>
                  Allow visual customization through
                  design tokens and CSS variables.
                </td>
              </tr>
              <tr>
                <td>Reusable</td>
                <td>
                  Keep components independent from
                  application business logic.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}