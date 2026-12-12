import { useState } from "react";
import type { CSSProperties } from "react";

import Sidebar from "./components/Sidebar";
import IntroductionPage from "./pages/IntroductionPage";
import InstallationPage from "./pages/InstallationPage";
import ThemingPage from "./pages/ThemingPage";
import ButtonPage from "./pages/ButtonPage";

type PlaygroundPage =
  | "introduction"
  | "installation"
  | "theming"
  | "button";

export default function App() {
  const [currentPage, setCurrentPage] =
    useState<PlaygroundPage>("button");

  const [dark, setDark] = useState(false);
  const [primary, setPrimary] = useState<string | null>(
    null
  );

  const themeStyles = primary
    ? ({
        "--uix-primary": primary,
        "--uix-primary-foreground": "#ffffff",
        "--uix-primary-hover": `color-mix(in srgb, ${primary}, black 15%)`,
      } as CSSProperties)
    : undefined;

  function renderPage() {
    switch (currentPage) {
      case "introduction":
        return <IntroductionPage />;

      case "installation":
        return <InstallationPage />;

      case "theming":
        return <ThemingPage />;

      case "button":
      default:
        return <ButtonPage />;
    }
  }

  return (
    <div
      className="app"
      data-theme={dark ? "dark" : "light"}
      style={themeStyles}
    >
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <main className="main">
        <header className="topbar">
          <span>Documentation</span>

          <div className="theme-controls">
            <label htmlFor="primary-color">
              Primary
            </label>

            <input
              id="primary-color"
              type="color"
              value={primary ?? (dark ? "#fafafa" : "#18181b")}
              onChange={(event) => {
                setPrimary(event.target.value);
              }}
            />

            <button
              type="button"
              className="control-button"
              onClick={() => setPrimary(null)}
            >
              Reset
            </button>

            <button
              type="button"
              className="control-button"
              onClick={() => setDark((value) => !value)}
            >
              {dark ? "Light" : "Dark"}
            </button>
          </div>
        </header>

        {renderPage()}
      </main>
    </div>
  );
}