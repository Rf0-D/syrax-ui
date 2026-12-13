"use client";

import { forwardRef } from "react";

import { cn } from "../../utils/cn.js";

import type {
  FieldProps,
  FieldLabelProps,
  FieldDescriptionProps,
  FieldMessageProps,
} from "./field.types.js";

export const Field = forwardRef<HTMLDivElement, FieldProps>(
  function Field({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={cn(
          "syrax:flex",
          "syrax:flex-col",
          "syrax:gap-2",
          "syrax:w-full",
          className
        )}
      />
    );
  }
);

Field.displayName = "Field";

export const FieldLabel = forwardRef<
  HTMLLabelElement,
  FieldLabelProps
>(function FieldLabel({ className, ...props }, ref) {
  return (
    <label
      {...props}
      ref={ref}
      className={cn(
        "syrax:text-sm",
        "syrax:font-medium",
        "syrax:text-(color:--syrax-foreground)",
        className
      )}
    />
  );
});

FieldLabel.displayName = "FieldLabel";

export const FieldDescription = forwardRef<
  HTMLParagraphElement,
  FieldDescriptionProps
>(function FieldDescription(
  { className, ...props },
  ref
) {
  return (
    <p
      {...props}
      ref={ref}
      className={cn(
        "syrax:m-0",
        "syrax:text-sm",
        "syrax:leading-relaxed",
        "syrax:text-(color:--syrax-muted-foreground)",
        className
      )}
    />
  );
});

FieldDescription.displayName = "FieldDescription";

export const FieldMessage = forwardRef<
  HTMLParagraphElement,
  FieldMessageProps
>(function FieldMessage(
  { tone = "default", className, ...props },
  ref
) {
  const toneClasses =
    tone === "error"
      ? "syrax:text-(color:--syrax-destructive)"
      : tone === "success"
        ? "syrax:text-(color:--syrax-primary)"
        : "syrax:text-(color:--syrax-muted-foreground)";

  return (
    <p
      {...props}
      ref={ref}
      className={cn(
        "syrax:m-0",
        "syrax:text-sm",
        "syrax:leading-relaxed",
        toneClasses,
        className
      )}
    />
  );
});

FieldMessage.displayName = "FieldMessage";