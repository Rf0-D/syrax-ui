import type { ComponentPropsWithoutRef } from "react";

export type CardVariant =
  | "outline"
  | "elevated"
  | "filled"
  | "ghost";

export type CardSize =
  | "sm"
  | "md"
  | "lg";

export interface CardProps
  extends ComponentPropsWithoutRef<"div"> {
  variant?: CardVariant;
  size?: CardSize;
}

export type CardHeaderProps =
  ComponentPropsWithoutRef<"div">;

export type CardTitleProps =
  ComponentPropsWithoutRef<"h3">;

export type CardDescriptionProps =
  ComponentPropsWithoutRef<"p">;

export type CardContentProps =
  ComponentPropsWithoutRef<"div">;

export type CardFooterProps =
  ComponentPropsWithoutRef<"div">;