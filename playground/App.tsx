import { useState } from "react";
import type { CSSProperties } from "react";

import Sidebar from "./components/Sidebar";

import HomePage from "./pages/HomePage";
import IntroductionPage from "./pages/IntroductionPage";
import InstallationPage from "./pages/InstallationPage";
import ThemingPage from "./pages/ThemingPage";
import ButtonPage from "./pages/ButtonPage";
import InputPage from "./pages/InputPage";
import CardPage from "./pages/CardPage";
import DialogPage from "./pages/DialogPage";
import DropdownMenuPage from "./pages/DropdownMenuPage";
import SeverInfinityListWrapperPage from "./pages/tools/SeverInfinityListWrapperPage";
import ServerRequestManagerPage
  from "./pages/tools/server-request-manager/OverviewPage";
import ToolsIntroductionPage
  from "./pages/tools/IntroductionPage";

import ServerRequestManagerQuickStartPage
  from "./pages/tools/server-request-manager/QuickStartPage";

import ServerRequestManagerApiReferencePage
  from "./pages/tools/server-request-manager/ApiReferencePage";


import { useNavigation } from "./navigation";

export default function App() {
  const { currentPage, navigate } = useNavigation();

  const [dark, setDark] = useState(true);

  const [primary, setPrimary] =
    useState<string | null>(null);

  const themeStyles = primary
    ? ({
      "--syrax-primary": primary,
      "--syrax-primary-foreground": "#ffffff",
      "--syrax-primary-hover":
        `color-mix(in srgb, ${primary}, black 15%)`,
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
        return <ButtonPage />;
      case "input":
        return <InputPage />;

      case "card":
        return <CardPage />;
      case "dialog":
        return <DialogPage />;
      case "dropdownMenu":
        return <DropdownMenuPage />;
      case "severInfinityListWrapper":
        return <SeverInfinityListWrapperPage />;
      case "serverRequestManager":
        return <ServerRequestManagerPage />;
      case "toolsIntroduction":
        return <ToolsIntroductionPage />;

      case "serverRequestManager":
        return <ServerRequestManagerPage />;

      case "serverRequestManagerQuickStart":
        return <ServerRequestManagerQuickStartPage />;

      case "serverRequestManagerApiReference":
        return <ServerRequestManagerApiReferencePage />;

      case "severInfinityListWrapper":
        return <SeverInfinityListWrapperPage />;
      default:
        return <IntroductionPage />;
    }
  }

  if (currentPage === "home") {
    return <HomePage />;
  }

  return (
    <div
      className="app"
      data-theme={dark ? "dark" : "light"}
      style={themeStyles}
    >
      <Sidebar
        currentPage={currentPage}
        onNavigate={navigate}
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
              value={
                primary ??
                (dark ? "#fafafa" : "#18181b")
              }
              onChange={(event) =>
                setPrimary(event.target.value)
              }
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
              onClick={() =>
                setDark((value) => !value)
              }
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
