import type {
  PlaygroundPage,
} from "../navigation";

import type {
  NavigationNode,
  NavigationPageItem,
  NavigationGroupState,
} from "./navigation.types";

/* ========================================
   Default group state
   ======================================== */

export function getDefaultGroupState(
  nodes: readonly NavigationNode[]
): NavigationGroupState {
  const state: NavigationGroupState = {};

  for (const node of nodes) {
    if (node.type !== "group") {
      continue;
    }

    state[node.id] =
      node.defaultOpen ?? false;

    Object.assign(
      state,
      getDefaultGroupState(node.children)
    );
  }

  return state;
}

/* ========================================
   Find active page ancestors
   ======================================== */

export function findPageAncestors(
  nodes: readonly NavigationNode[],
  page: PlaygroundPage
): string[] | null {
  for (const node of nodes) {
    if (
      node.type === "page" &&
      node.id === page
    ) {
      return [];
    }

    if (node.type === "group") {
      const ancestors = findPageAncestors(
        node.children,
        page
      );

      if (ancestors !== null) {
        return [
          node.id,
          ...ancestors,
        ];
      }
    }
  }

  return null;
}

/* ========================================
   Open active page groups
   ======================================== */

export function openPageAncestors(
  state: NavigationGroupState,
  nodes: readonly NavigationNode[],
  page: PlaygroundPage
): NavigationGroupState {
  const ancestors =
    findPageAncestors(nodes, page) ?? [];

  const nextState = {
    ...state,
  };

  for (const id of ancestors) {
    nextState[id] = true;
  }

  return nextState;
}

/* ========================================
   Flatten available pages
   ======================================== */

export function flattenNavigationPages(
  nodes: readonly NavigationNode[]
): NavigationPageItem[] {
  const pages: NavigationPageItem[] = [];

  for (const node of nodes) {
    if (node.type === "page") {
      pages.push(node);

      continue;
    }

    if (node.type === "group") {
      pages.push(
        ...flattenNavigationPages(
          node.children
        )
      );
    }
  }

  return pages;
}

/* ========================================
   Find neighboring pages
   ======================================== */

export function getAdjacentPages(
  nodes: readonly NavigationNode[],
  currentPage: PlaygroundPage
): {
  previous: NavigationPageItem | undefined;
  next: NavigationPageItem | undefined;
} {
  const pages =
    flattenNavigationPages(nodes);

  const index = pages.findIndex(
    (page) => page.id === currentPage
  );

  if (index === -1) {
    return {
      previous: undefined,
      next: undefined,
    };
  }

  return {
    previous: pages[index - 1],
    next: pages[index + 1],
  };
}

/* ========================================
   Navigation breadcrumbs
   ======================================== */

export function getNavigationBreadcrumbs(
  nodes: readonly NavigationNode[],
  page: PlaygroundPage
): NavigationNode["label"][] | null {
  for (const node of nodes) {
    if (
      node.type === "page" &&
      node.id === page
    ) {
      return [node.label];
    }

    if (node.type === "group") {
      const breadcrumbs =
        getNavigationBreadcrumbs(
          node.children,
          page
        );

      if (breadcrumbs !== null) {
        return [
          node.label,
          ...breadcrumbs,
        ];
      }
    }
  }

  return null;
}
