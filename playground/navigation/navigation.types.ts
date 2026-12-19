import type {
  PlaygroundPage,
} from "../navigation";

import type { MessageKey } from "../i18n";

/* ========================================
   Navigation page
   ======================================== */

export interface NavigationPageItem {
  type: "page";

  id: PlaygroundPage;

  label: MessageKey;
}

/* ========================================
   Navigation group
   ======================================== */

export interface NavigationGroupItem {
  type: "group";

  id: string;

  label: MessageKey;

  children: readonly NavigationNode[];

  defaultOpen?: boolean;
}

/* ========================================
   Upcoming documentation
   ======================================== */

export interface NavigationPendingItem {
  type: "pending";

  id: string;

  label: MessageKey;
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
