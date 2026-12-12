import type { ComponentPropsWithoutRef } from "react";

export type DialogSize =
  | "sm"
  | "md"
  | "lg"
  | "xl";

export interface DialogProps
  extends Omit<ComponentPropsWithoutRef<"dialog">, "open"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  size?: DialogSize;
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
}

export type DialogHeaderProps =
  ComponentPropsWithoutRef<"div">;

export type DialogTitleProps =
  ComponentPropsWithoutRef<"h2">;

export type DialogDescriptionProps =
  ComponentPropsWithoutRef<"p">;

export type DialogContentProps =
  ComponentPropsWithoutRef<"div">;

export type DialogFooterProps =
  ComponentPropsWithoutRef<"div">;

export type DialogCloseProps =
  Omit<ComponentPropsWithoutRef<"button">, "type">;
