import { useState } from "react";
import type { CSSProperties } from "react";

import Sidebar from "./components/Sidebar";

import { useNavigation } from "./navigation";
import { useLanguage } from "./i18n";

/* ========================================
   Getting Started
   ======================================== */

import HomePage from "./pages/HomePage";
import IntroductionPage from "./pages/IntroductionPage";
import InstallationPage from "./pages/InstallationPage";
import StylingPage from "./pages/StylingPage";
import ThemingPage from "./pages/ThemingPage";
import CustomizationPage from "./pages/CustomizationPage";

/* ========================================
   UI Components
   ======================================== */

import ButtonPage from "./pages/ButtonPage";
import InputPage from "./pages/InputPage";
import CardPage from "./pages/CardPage";
import DialogPage from "./pages/DialogPage";
import DropdownMenuPage from "./pages/DropdownMenuPage";

/* ========================================
   Tools
   ======================================== */

import ToolsIntroductionPage
  from "./pages/tools/IntroductionPage";

/* ServerRequestManager */

import ServerRequestManagerPage
  from "./pages/tools/server-request-manager/OverviewPage";

import ServerRequestManagerQuickStartPage
  from "./pages/tools/server-request-manager/QuickStartPage";

import ServerRequestManagerApiReferencePage
  from "./pages/tools/server-request-manager/ApiReferencePage";

/* SeverInfinityList */

import SeverInfinityListPage
  from "./pages/tools/SeverInfinityListPage";

import SeverInfinityListQuickStartPage
  from "./pages/tools/sever-infinity-list/QuickStartPage";
import SeverInfinityListCoreConceptsPage
  from "./pages/tools/sever-infinity-list/CoreConceptsPage";
import SeverInfinityListGuidesPage
  from "./pages/tools/sever-infinity-list/GuidesPage";
import SeverInfinityListExamplesPage
  from "./pages/tools/sever-infinity-list/ExamplesPage";
import SeverInfinityListApiPage
  from "./pages/tools/sever-infinity-list/ApiReferencePage";

/* ========================================
   Application
   ======================================== */

export default function App() {
  const { currentPage, navigate } =
    useNavigation();

  const [dark, setDark] = useState(true);

  const [primary, setPrimary] =
    useState<string | null>(null);

  const { language, setLanguage, t } =
    useLanguage();

  /* ========================================
     Theme configuration
     ======================================== */

  const themeStyles = primary
    ? ({
        "--syrax-primary": primary,
        "--syrax-primary-foreground": "#ffffff",
        "--syrax-primary-hover":
          `color-mix(in srgb, ${primary}, black 15%)`,
      } as CSSProperties)
    : undefined;

  /* ========================================
     Page rendering
     ======================================== */

  function renderPage() {
    switch (currentPage) {
      /* Getting Started */

      case "introduction":
        return <IntroductionPage />;

      case "installation":
        return <InstallationPage />;

      case "styling":
        return <StylingPage />;

      case "theming":
        return <ThemingPage />;

      case "customization":
        return <CustomizationPage />;

      /* UI Components */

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

      /* Tools */

      case "toolsIntroduction":
        return <ToolsIntroductionPage />;

      /* ServerRequestManager */

      case "serverRequestManager":
        return <ServerRequestManagerPage />;

      case "serverRequestManagerQuickStart":
        return <ServerRequestManagerQuickStartPage />;

      case "serverRequestManagerApiReference":
        return <ServerRequestManagerApiReferencePage />;

      /* SeverInfinityList */

      case "severInfinityList":
        return <SeverInfinityListPage />;

      case "severInfinityListArchitecture":
        return <SeverInfinityListCoreConceptsPage />;

      case "severInfinityListCoreConcepts":
        return <SeverInfinityListCoreConceptsPage />;

      case "severInfinityListGuides":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListQuickStart":
        return <SeverInfinityListQuickStartPage />;

      case "severInfinityListPagination":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListScroll":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListFilters":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListLoading":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListAdapters":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListCaching":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListStyling":
        return <SeverInfinityListGuidesPage />;

      case "severInfinityListExamples":
        return <SeverInfinityListExamplesPage />;

      case "severInfinityListApi":
        return <SeverInfinityListApiPage />;

      default:
        return <IntroductionPage />;
    }
  }

  /* ========================================
     Home
     ======================================== */

  if (currentPage === "home") {
    return <HomePage />;
  }

  /* ========================================
     Documentation layout
     ======================================== */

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
          <span>{t("app.documentation")}</span>

          <div className="theme-controls">
            <label htmlFor="primary-color">
              {t("app.primary")}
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
              {t("app.reset")}
            </button>

            <button
              type="button"
              className="control-button"
              onClick={() =>
                setDark((value) => !value)
              }
            >
              {dark
                ? t("app.light")
                : t("app.dark")}
            </button>

            <label
              htmlFor="documentation-language"
              className="sr-only"
            >
              {t("app.language")}
            </label>

            <select
              id="documentation-language"
              className="language-select"
              value={language}
              aria-label={t("app.language")}
              onChange={(event) =>
                setLanguage(
                  event.target.value === "es"
                    ? "es"
                    : "en"
                )
              }
            >
              <option value="en">English — EN</option>
              <option value="es">Español — ES</option>
            </select>
          </div>
        </header>

        {renderPage()}
      </main>
    </div>
  );
}
