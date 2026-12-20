import { ColdDragon } from "../icons";
import { useLanguage } from "../i18n";

export default function HomePage() {
  const { t } = useLanguage();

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

        <nav aria-label={t("home.mainNavigation")}>
          <a
            href="#/introduction"
            className="landing-nav-link"
          >
            {t("app.documentation")}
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
            {t("home.description")}
          </p>

          <span className="landing-package">
            @syrax_cold/syrax-ui
          </span>

          <span className="landing-version">
            v0.1.0
          </span>

          <div className="landing-actions">
            <a
              href="#/introduction"
              className="landing-button primary"
            >
              {t("home.getStarted")}
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#/components/button"
              className="landing-button secondary"
            >
              {t("home.explore")}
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
