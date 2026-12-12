import { ColdDragon } from "../icons";

export default function HomePage() {
  return (
    <div className="landing">
      <header className="landing-header">
        <a href="#/" className="landing-brand">
          <ColdDragon
            size={36}
            aria-hidden="true"
            focusable="false"
          />

          <span>Syrax UI</span>
        </a>

        <nav aria-label="Main navigation">
          <a
            href="#/introduction"
            className="landing-nav-link"
          >
            Documentation
          </a>
        </nav>
      </header>

      <main className="landing-main">
        <div className="landing-hero">
          <ColdDragon
            size={160}
            className="landing-logo"
            aria-hidden="true"
            focusable="false"
          />

          <h1>Syrax UI</h1>

          <p className="landing-description">
            Native React Component Library
          </p>

          <span className="landing-package">
            @cold/syrax-ui
          </span>

          <span className="landing-version">
            v0.1.0
          </span>

          <div className="landing-actions">
            <a
              href="#/introduction"
              className="landing-button primary"
            >
              Get started
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#/components/button"
              className="landing-button secondary"
            >
              Explore components
            </a>
          </div>
        </div>
      </main>

      <footer className="landing-footer">
        <span>React</span>
        <span aria-hidden="true">·</span>

        <span>TypeScript</span>
        <span aria-hidden="true">·</span>

        <span>Tailwind CSS</span>
        <span aria-hidden="true">·</span>

        <span>Native First</span>
      </footer>
    </div>
  );
}
