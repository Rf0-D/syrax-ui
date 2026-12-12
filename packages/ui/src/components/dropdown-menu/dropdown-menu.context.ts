"use client";

import {
  createContext,
  useContext,
} from "react";

import type { RefObject } from "react";

export interface DropdownMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;

  triggerRef: RefObject<HTMLButtonElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;

  triggerId: string;
  contentId: string;

  initialFocus: {
    current: "first" | "last";
  };

  close: (restoreFocus?: boolean) => void;
}

export const DropdownMenuContext =
  createContext<DropdownMenuContextValue | null>(
    null
  );

export function useDropdownMenuContext() {
  const context = useContext(DropdownMenuContext);

  if (!context) {
    throw new Error(
      "DropdownMenu components must be used within a DropdownMenu."
    );
  }

  return context;
}