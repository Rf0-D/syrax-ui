import { useState } from "react";
import type { CSSProperties } from "react";

import Sidebar from "./components/Sidebar";
import ButtonPage from "./pages/ButtonPage";

export default function App() {
  const [dark, setDark] = useState(false);
  const [primary, setPrimary] = useState<string | null>(null);

  const themeStyles = primary
    ? ({
        "--uix-primary": primary,
        "--uix-primary-foreground": "#ffffff",
        "--uix-primary-hover":
          `color-mix(in srgb, ${primary}, black 15%)`,
      } as CSSProperties)
    : undefined;

  return (
    <div
      className="app"
      data-theme={dark ? "dark" : "light"}
      style={themeStyles}
    >
      <Sidebar />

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
              onClick={() => setDark(value => !value)}
            >
              {dark ? "Light" : "Dark"}
            </button>
          </div>
        </header>

        <ButtonPage />
      </main>
    </div>
  );
}
