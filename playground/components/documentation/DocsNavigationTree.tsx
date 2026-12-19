import {
  useEffect,
  useState,
} from "react";

import {
  routes,
} from "../../navigation";

import type {
  PlaygroundPage,
} from "../../navigation";

import type {
  NavigationNode,
  NavigationGroupState,
} from "../../navigation/navigation.types";

import {
  navigationConfig,
} from "../../navigation/navigation.config";

import {
  getDefaultGroupState,
  openPageAncestors,
} from "../../navigation/navigation.utils";

import { useLanguage } from "../../i18n";

/* ========================================
   Storage
   ======================================== */

const STORAGE_KEY =
  "syrax-docs-navigation-v1";

function readGroupState(): NavigationGroupState {
  const defaults =
    getDefaultGroupState(navigationConfig);

  try {
    const stored =
      localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return defaults;
    }

    const parsed: unknown =
      JSON.parse(stored);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      return defaults;
    }

    const record =
      parsed as Record<string, unknown>;

    for (const id of Object.keys(defaults)) {
      const value = record[id];

      if (typeof value === "boolean") {
        defaults[id] = value;
      }
    }

    return defaults;
  } catch {
    return defaults;
  }
}

/* ========================================
   Chevron
   ======================================== */

function Chevron({
  open,
}: {
  open: boolean;
}) {
  return (
    <svg
      className="docs-nav-chevron"
      data-open={open}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/* ========================================
   Recursive navigation
   ======================================== */

interface NavigationItemsProps {
  nodes: readonly NavigationNode[];

  currentPage: PlaygroundPage;

  groups: NavigationGroupState;

  depth: number;

  onToggle: (id: string) => void;

  onNavigate: (
    page: PlaygroundPage
  ) => void;

  translate: ReturnType<typeof useLanguage>["t"];
}

function NavigationItems({
  nodes,
  currentPage,
  groups,
  depth,
  onToggle,
  onNavigate,
  translate,
}: NavigationItemsProps) {
  return (
    <ul
      className="docs-nav-list"
      data-depth={depth}
    >
      {nodes.map((node) => {
        if (node.type === "group") {
          const open =
            groups[node.id] ?? false;

          const contentId =
            `docs-nav-group-${node.id}`;

          return (
            <li
              key={node.id}
              className="docs-nav-group"
            >
              <button
                type="button"
                className="docs-nav-group-button"
                data-depth={depth}
                aria-expanded={open}
                aria-controls={contentId}
                onClick={() =>
                  onToggle(node.id)
                }
              >
                <span>
                  {translate(node.label)}
                </span>

                <Chevron open={open} />
              </button>

              <div
                id={contentId}
                className="docs-nav-children"
                hidden={!open}
              >
                {open && (
                  <NavigationItems
                    nodes={node.children}
                    currentPage={currentPage}
                    groups={groups}
                    depth={depth + 1}
                    onToggle={onToggle}
                    onNavigate={onNavigate}
                    translate={translate}
                  />
                )}
              </div>
            </li>
          );
        }

        if (node.type === "pending") {
          return (
            <li key={node.id}>
              <span
                className="docs-nav-pending"
                title={translate("nav.soonTitle")}
              >
                <span>
                  {translate(node.label)}
                </span>

                <small> {translate("nav.soon")} </small>
              </span>
            </li>
          );
        }

        const active =
          currentPage === node.id;

        return (
          <li key={node.id}>
            <a
              href={`#${routes[node.id]}`}
              className="docs-nav-link"
              data-active={active}
              aria-current={
                active
                  ? "page"
                  : undefined
              }
              onClick={(event) => {
                if (
                  event.ctrlKey ||
                  event.metaKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                ) {
                  return;
                }

                event.preventDefault();

                onNavigate(node.id);
              }}
            >
              {translate(node.label)}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/* ========================================
   Public navigation tree
   ======================================== */

interface DocsNavigationTreeProps {
  currentPage: PlaygroundPage;

  onNavigate: (
    page: PlaygroundPage
  ) => void;
}

export default function DocsNavigationTree({
  currentPage,
  onNavigate,
}: DocsNavigationTreeProps) {
  const { t } = useLanguage();

  const [groups, setGroups] =
    useState<NavigationGroupState>(
      () =>
        openPageAncestors(
          readGroupState(),
          navigationConfig,
          currentPage
        )
    );

  /* Open groups when the route changes */

  useEffect(() => {
    setGroups((previous) =>
      openPageAncestors(
        previous,
        navigationConfig,
        currentPage
      )
    );
  }, [currentPage]);

  /* Persist navigation state */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(groups)
      );
    } catch {
      // Navigation remains usable
      // when storage is unavailable.
    }
  }, [groups]);

  function toggleGroup(id: string) {
    setGroups((previous) => ({
      ...previous,

      [id]: !(previous[id] ?? false),
    }));
  }

  return (
    <nav
      className="docs-navigation"
      aria-label={t("nav.label")}
    >
      <NavigationItems
        nodes={navigationConfig}
        currentPage={currentPage}
        groups={groups}
        depth={0}
        onToggle={toggleGroup}
        onNavigate={onNavigate}
        translate={t}
      />
    </nav>
  );
}
