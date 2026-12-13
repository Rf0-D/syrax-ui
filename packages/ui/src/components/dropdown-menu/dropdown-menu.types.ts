import type {
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

import type { ButtonProps } from "../button/button.types.js";

export type DropdownMenuAlign =
  | "start"
  | "center"
  | "end";

export type DropdownMenuSide =
  | "top"
  | "bottom";

export type DropdownMenuItemVariant =
  | "default"
  | "destructive";

export interface DropdownMenuProps {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export interface DropdownMenuTriggerProps
  extends ButtonProps {
  showChevron?: boolean;
}

export interface DropdownMenuContentProps
  extends Omit<
    ComponentPropsWithoutRef<"div">,
    "popover"
  > {
  align?: DropdownMenuAlign;
  side?: DropdownMenuSide;
  sideOffset?: number;
}

export interface DropdownMenuItemProps
  extends Omit<
    ComponentPropsWithoutRef<"button">,
    "type" | "onSelect"
  > {
  variant?: DropdownMenuItemVariant;
  closeOnSelect?: boolean;
  onSelect?: () => void;
}

export type DropdownMenuLabelProps =
  ComponentPropsWithoutRef<"div">;

export type DropdownMenuSeparatorProps =
  ComponentPropsWithoutRef<"div">;

export type DropdownMenuGroupProps =
  ComponentPropsWithoutRef<"div">;

export type DropdownMenuShortcutProps =
  ComponentPropsWithoutRef<"span">;