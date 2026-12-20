import { ColdDragon } from "../icons";

import type {
  PlaygroundPage,
} from "../navigation";

import DocsNavigationTree
  from "./documentation/DocsNavigationTree";

import { useLanguage } from "../i18n";

/* ========================================
   Types
   ======================================== */

interface SidebarProps {
  currentPage: PlaygroundPage;
  onNavigate: (page: PlaygroundPage) => void;
}

/* ========================================
   Sidebar
   ======================================== */

export default function Sidebar({
  currentPage,
  onNavigate,
}: SidebarProps) {
  const { t } = useLanguage();

  return (
    <aside className="sidebar">
      {/* Brand */}

      <a href="#/" className="brand">
        <ColdDragon
          size={36}
          className="brand-logo"
          aria-hidden="true"
          focusable="false"
        />

        <h2>Syrax UI</h2>

        <span>v0.1.0</span>
      </a>

      <p className="brand-description">
        {t("brand.description")}
      </p>

      {/* Navigation */}

      <DocsNavigationTree
        currentPage={currentPage}
        onNavigate={onNavigate}
      />

      {/* Footer */}

      <footer className="sidebar-footer">
        @syrax_cold/syrax-ui
      </footer>
    </aside>
  );
}
