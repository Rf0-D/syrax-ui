import type {
  PlaygroundPage,
} from "../navigation";

/* ========================================
   Navigation page
   ======================================== */

export interface NavigationPageItem {
  type: "page";

  id: PlaygroundPage;

  label: string;
}

/* ========================================
   Navigation group
   ======================================== */

export interface NavigationGroupItem {
  type: "group";

  id: string;

  label: string;

  children: readonly NavigationNode[];

  defaultOpen?: boolean;
}

/* ========================================
   Upcoming documentation
   ======================================== */

export interface NavigationPendingItem {
  type: "pending";

  id: string;

  label: string;
}

/* ========================================
   Navigation node
   ======================================== */

export type NavigationNode =
  | NavigationPageItem
  | NavigationGroupItem
  | NavigationPendingItem;

/* ========================================
   Navigation state
   ======================================== */

export type NavigationGroupState =
  Record<string, boolean>;