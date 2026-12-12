import type { ComponentPropsWithoutRef } from "react";

export type InputVariant =
  | "outline"
  | "filled"
  | "ghost";

export type InputSize =
  | "sm"
  | "md"
  | "lg";

export interface InputProps
  extends Omit<ComponentPropsWithoutRef<"input">, "size"> {
  variant?: InputVariant;
  size?: InputSize;
  invalid?: boolean;
  passwordToggle?: boolean;
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
}