import {
  useEffect,
  useId,
  useState,
} from "react";

import type { ReactNode } from "react";

import { ColdDragon } from "../icons";

import type {
  PlaygroundPage,
} from "../navigation";

/* ========================================
   Types
   ======================================== */

interface SidebarProps {
  currentPage: PlaygroundPage;
  onNavigate: (page: PlaygroundPage) => void;
}

type SidebarGroupId =
  | "gettingStarted"
  | "components"
  | "tools";

type SidebarGroups =
  Record<SidebarGroupId, boolean>;

interface NavigationItem {
  id: PlaygroundPage;
  label: string;
}

/* ========================================
   Configuration
   ======================================== */

const STORAGE_KEY = "syrax-sidebar-groups";

const defaultGroups: SidebarGroups = {
  gettingStarted: true,
  components: true,
  tools: false,
};

const gettingStartedItems: readonly NavigationItem[] = [
  {
    id: "introduction",
    label: "Introduction",
  },
  {
    id: "installation",
    label: "Installation",
  },
  {
    id: "theming",
    label: "Theming",
  },
];

const componentItems: readonly NavigationItem[] = [
  {
    id: "button",
    label: "Button",
  },
  {
    id: "input",
    label: "Input",
  },
  {
    id: "card",
    label: "Card",
  },
  {
    id: "dialog",
    label: "Dialog",
  },
  {
    id: "dropdownMenu",
    label: "DropdownMenu",
  },
];

const toolItems = [
  "Hooks",
  "Server Queries",
  "Wrappers",
] as const;

/* ========================================
   Storage
   ======================================== */

function getInitialGroups(): SidebarGroups {
  try {
    const stored =
      localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return { ...defaultGroups };
    }

    const parsed: unknown =
      JSON.parse(stored);

    if (
      typeof parsed !== "object" ||
      parsed === null
    ) {
      return { ...defaultGroups };
    }

    const groups =
      parsed as Partial<SidebarGroups>;

    return {
      gettingStarted:
        typeof groups.gettingStarted === "boolean"
          ? groups.gettingStarted
          : defaultGroups.gettingStarted,

      components:
        typeof groups.components === "boolean"
          ? groups.components
          : defaultGroups.components,

      tools:
        typeof groups.tools === "boolean"
          ? groups.tools
          : defaultGroups.tools,
    };
  } catch {
    return { ...defaultGroups };
  }
}

/* ========================================
   SidebarGroup
   ======================================== */

interface SidebarGroupProps {
  title: string;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}

function SidebarGroup({
  title,
  expanded,
  onToggle,
  children,
}: SidebarGroupProps) {
  const contentId = useId();

  return (
    <section className="nav-group">
      <button
        type="button"
        className="nav-group-trigger"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={onToggle}
      >
        <span>{title}</span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
          className={
            expanded
              ? "nav-group-chevron expanded"
              : "nav-group-chevron"
          }
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div
        id={contentId}
        className="nav-list"
        hidden={!expanded}
      >
        {children}
      </div>
    </section>
  );
}

/* ========================================
   Sidebar
   ======================================== */

export default function Sidebar({
  currentPage,
  onNavigate,
}: SidebarProps) {
  const [groups, setGroups] =
    useState<SidebarGroups>(getInitialGroups);

  /* Persist expanded sections */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(groups)
      );
    } catch {
      // Navigation remains functional
      // when storage is unavailable.
    }
  }, [groups]);

  /* Expand the active page group */

  useEffect(() => {
    const isGettingStarted =
      gettingStartedItems.some(
        (item) => item.id === currentPage
      );

    const isComponent =
      componentItems.some(
        (item) => item.id === currentPage
      );

    setGroups((previous) => {
      if (
        isGettingStarted &&
        !previous.gettingStarted
      ) {
        return {
          ...previous,
          gettingStarted: true,
        };
      }

      if (
        isComponent &&
        !previous.components
      ) {
        return {
          ...previous,
          components: true,
        };
      }

      return previous;
    });
  }, [currentPage]);

  function toggleGroup(
    group: SidebarGroupId
  ) {
    setGroups((previous) => ({
      ...previous,
      [group]: !previous[group],
    }));
  }

  function renderNavigationItem(
    item: NavigationItem
  ) {
    const active =
      currentPage === item.id;

    return (
      <button
        key={item.id}
        type="button"
        className={
          active
            ? "nav-item active"
            : "nav-item"
        }
        aria-current={
          active ? "page" : undefined
        }
        onClick={() => onNavigate(item.id)}
      >
        {item.label}
      </button>
    );
  }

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
        Native Component Library
      </p>

      {/* Navigation */}

      <nav
        className="sidebar-nav"
        aria-label="Documentation navigation"
      >
        <SidebarGroup
          title="Getting Started"
          expanded={groups.gettingStarted}
          onToggle={() =>
            toggleGroup("gettingStarted")
          }
        >
          {gettingStartedItems.map(
            renderNavigationItem
          )}
        </SidebarGroup>

        <SidebarGroup
          title="Components"
          expanded={groups.components}
          onToggle={() =>
            toggleGroup("components")
          }
        >
          {componentItems.map(
            renderNavigationItem
          )}
        </SidebarGroup>

        <SidebarGroup
          title="Tools"
          expanded={groups.tools}
          onToggle={() =>
            toggleGroup("tools")
          }
        >
          {toolItems.map((item) => (
            <button
              key={item}
              type="button"
              className="nav-item"
              disabled
            >
              <span>{item}</span>

              <span className="coming-soon">
                Soon
              </span>
            </button>
          ))}
        </SidebarGroup>
      </nav>

      <div className="sidebar-separator" />

      <footer className="sidebar-footer">
        @cold/syrax-ui
      </footer>
    </aside>
  );
}
