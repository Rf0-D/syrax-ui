"use client";

import { forwardRef } from "react";

import { cn } from "../../utils/cn.js";

import type {
  ButtonProps,
  ButtonSize,
  ButtonVariant,
} from "./button.types.js";

const baseClasses = cn(
  "uix:inline-flex",
  "uix:items-center",
  "uix:justify-center",
  "uix:gap-2",
  "uix:box-border",
  "uix:font-[inherit]",
  "uix:font-medium",
  "uix:rounded-(--uix-radius)",
  "uix:border",
  "uix:border-solid",
  "uix:cursor-pointer",
  "uix:transition-colors",
  "uix:duration-(--uix-transition-duration)",
  "uix:focus-visible:outline-solid",
  "uix:focus-visible:outline-2",
  "uix:focus-visible:outline-offset-2",
  "uix:focus-visible:outline-(color:--uix-ring)",
  "uix:disabled:opacity-50",
  "uix:disabled:cursor-not-allowed",
  "uix:motion-reduce:transition-none"
);

const variants: Record<ButtonVariant, string> = {
  primary: cn(
    "uix:bg-(--uix-primary)",
    "uix:text-(color:--uix-primary-foreground)",
    "uix:border-transparent",
    "uix:enabled:hover:bg-(--uix-primary-hover)"
  ),

  secondary: cn(
    "uix:bg-(--uix-secondary)",
    "uix:text-(color:--uix-secondary-foreground)",
    "uix:border-transparent",
    "uix:enabled:hover:bg-(--uix-secondary-hover)"
  ),

  outline: cn(
    "uix:bg-transparent",
    "uix:text-(color:--uix-foreground)",
    "uix:border-(color:--uix-border)",
    "uix:enabled:hover:bg-(--uix-muted)"
  ),

  ghost: cn(
    "uix:bg-transparent",
    "uix:text-(color:--uix-foreground)",
    "uix:border-transparent",
    "uix:enabled:hover:bg-(--uix-muted)"
  ),

  destructive: cn(
    "uix:bg-(--uix-destructive)",
    "uix:text-(color:--uix-destructive-foreground)",
    "uix:border-transparent",
    "uix:enabled:hover:bg-(--uix-destructive-hover)"
  ),
};

const sizes: Record<ButtonSize, string> = {
  sm: "uix:h-8 uix:px-3 uix:text-xs",
  md: "uix:h-10 uix:px-4 uix:text-sm",
  lg: "uix:h-12 uix:px-6 uix:text-base",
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
              "uix:size-4",
              "uix:shrink-0",
              "uix:rounded-full",
              "uix:border-2",
              "uix:border-solid",
              "uix:border-current",
              "uix:border-t-transparent",
              "uix:animate-spin",
              "uix:motion-reduce:animate-none"
            )}
          />
        )}

        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
