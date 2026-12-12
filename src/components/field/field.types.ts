import type { ComponentPropsWithoutRef } from "react";

export type FieldProps = ComponentPropsWithoutRef<"div">;

export type FieldLabelProps = ComponentPropsWithoutRef<"label">;

export type FieldDescriptionProps =
  ComponentPropsWithoutRef<"p">;

export interface FieldMessageProps
  extends ComponentPropsWithoutRef<"p"> {
  tone?: "default" | "error" | "success";
}