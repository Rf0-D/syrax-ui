"use client";

import { forwardRef } from "react";

import { cn } from "../../utils/cn.js";

import type {
  ButtonProps,
  ButtonSize,
  ButtonVariant,
} from "./button.types.js";

const baseClasses = cn(
  "syrax:inline-flex",
  "syrax:items-center",
  "syrax:justify-center",
  "syrax:gap-2",
  "syrax:box-border",
  "syrax:font-[inherit]",
  "syrax:font-medium",
  "syrax:rounded-(--syrax-radius)",
  "syrax:border",
  "syrax:border-solid",
  "syrax:cursor-pointer",
  "syrax:transition-colors",
  "syrax:duration-(--syrax-transition-duration)",
  "syrax:focus-visible:outline-solid",
  "syrax:focus-visible:outline-2",
  "syrax:focus-visible:outline-offset-2",
  "syrax:focus-visible:outline-(color:--syrax-ring)",
  "syrax:disabled:opacity-50",
  "syrax:disabled:cursor-not-allowed",
  "syrax:motion-reduce:transition-none"
);

const variants: Record<ButtonVariant, string> = {
  primary: cn(
    "syrax:bg-(--syrax-primary)",
    "syrax:text-(color:--syrax-primary-foreground)",
    "syrax:border-transparent",
    "syrax:enabled:hover:bg-(--syrax-primary-hover)"
  ),

  secondary: cn(
    "syrax:bg-(--syrax-secondary)",
    "syrax:text-(color:--syrax-secondary-foreground)",
    "syrax:border-transparent",
    "syrax:enabled:hover:bg-(--syrax-secondary-hover)"
  ),

  outline: cn(
    "syrax:bg-transparent",
    "syrax:text-(color:--syrax-foreground)",
    "syrax:border-(color:--syrax-border)",
    "syrax:enabled:hover:bg-(--syrax-muted)"
  ),

  ghost: cn(
    "syrax:bg-transparent",
    "syrax:text-(color:--syrax-foreground)",
    "syrax:border-transparent",
    "syrax:enabled:hover:bg-(--syrax-muted)"
  ),

  destructive: cn(
    "syrax:bg-(--syrax-destructive)",
    "syrax:text-(color:--syrax-destructive-foreground)",
    "syrax:border-transparent",
    "syrax:enabled:hover:bg-(--syrax-destructive-hover)"
  ),
};

const sizes: Record<ButtonSize, string> = {
  sm: "syrax:h-8 syrax:px-3 syrax:text-xs",
  md: "syrax:h-10 syrax:px-4 syrax:text-sm",
  lg: "syrax:h-12 syrax:px-6 syrax:text-base",
};

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonProps
>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        {...props}
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || props["aria-busy"]}
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          className
        )}
      >
        {loading && (
          <span
            aria-hidden="true"
            className={cn(
              "syrax:size-4",
              "syrax:shrink-0",
              "syrax:rounded-full",
              "syrax:border-2",
              "syrax:border-solid",
              "syrax:border-current",
              "syrax:border-t-transparent",
              "syrax:animate-spin",
              "syrax:motion-reduce:animate-none"
            )}
          />
        )}

        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
