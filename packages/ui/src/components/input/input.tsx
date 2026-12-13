"use client";

import { forwardRef, useState } from "react";

import { cn } from "../../utils/cn.js";
import { EyeIcon, EyeOffIcon } from "./input.icons.js";

import type {
  InputProps,
  InputVariant,
  InputSize,
} from "./input.types.js";

const baseClasses = [
  "syrax:block",
  "syrax:w-full",
  "syrax:min-w-0",
  "syrax:box-border",
  "syrax:font-[inherit]",
  "syrax:rounded-(--syrax-radius)",
  "syrax:border",
  "syrax:border-solid",
  "syrax:text-(color:--syrax-foreground)",
  "syrax:placeholder:text-(color:--syrax-muted-foreground)",
  "syrax:transition-colors",
  "syrax:duration-(--syrax-transition-duration)",
  "syrax:focus-visible:outline-solid",
  "syrax:focus-visible:outline-2",
  "syrax:focus-visible:outline-offset-2",
  "syrax:focus-visible:outline-(color:--syrax-ring)",
  "syrax:disabled:opacity-50",
  "syrax:disabled:cursor-not-allowed",
  "syrax:motion-reduce:transition-none",
].join(" ");

const variantClasses: Record<InputVariant, string> = {
  outline: [
    "syrax:bg-(--syrax-background)",
    "syrax:border-(color:--syrax-border)",
  ].join(" "),
  filled: [
    "syrax:bg-(--syrax-muted)",
    "syrax:border-transparent",
  ].join(" "),
  ghost: [
    "syrax:bg-transparent",
    "syrax:border-transparent",
  ].join(" "),
};

const sizeClasses: Record<InputSize, string> = {
  sm: "syrax:h-8 syrax:px-3 syrax:text-xs",
  md: "syrax:h-10 syrax:px-3 syrax:text-sm",
  lg: "syrax:h-12 syrax:px-4 syrax:text-base",
};

const passwordPaddingClasses: Record<InputSize, string> = {
  sm: "syrax:pe-9",
  md: "syrax:pe-10",
  lg: "syrax:pe-12",
};

const toggleSizeClasses: Record<InputSize, string> = {
  sm: "syrax:w-8",
  md: "syrax:w-10",
  lg: "syrax:w-11",
};

const iconSizeClasses: Record<InputSize, string> = {
  sm: "syrax:size-4",
  md: "syrax:size-[18px]",
  lg: "syrax:size-5",
};

const invalidClasses = [
  "syrax:border-(color:--syrax-destructive)!",
  "syrax:focus-visible:outline-(color:--syrax-destructive)!",
].join(" ");

const toggleClasses = [
  "syrax:absolute",
  "syrax:inset-y-0",
  "syrax:end-0",
  "syrax:flex",
  "syrax:items-center",
  "syrax:justify-center",
  "syrax:border-0",
  "syrax:bg-transparent",
  "syrax:p-0",
  "syrax:rounded-(--syrax-radius)",
  "syrax:cursor-pointer",
  "syrax:text-(color:--syrax-muted-foreground)",
  "syrax:hover:text-(color:--syrax-foreground)",
  "syrax:focus-visible:outline-solid",
  "syrax:focus-visible:outline-2",
  "syrax:focus-visible:outline-offset-[-3px]",
  "syrax:focus-visible:outline-(color:--syrax-ring)",
  "syrax:disabled:opacity-50",
  "syrax:disabled:cursor-not-allowed",
].join(" ");

export const Input = forwardRef<
  HTMLInputElement,
  InputProps
>(function Input(
  {
    variant = "outline",
    size = "md",
    invalid = false,
    type = "text",
    passwordToggle = true,
    showPasswordLabel = "Show password",
    hidePasswordLabel = "Hide password",
    disabled = false,
    className,
    "aria-invalid": ariaInvalid,
    ...props
  },
  ref
) {
  const [passwordVisible, setPasswordVisible] =
    useState(false);

  const isPassword = type === "password";
  const hasPasswordToggle =
    isPassword && passwordToggle;

  const resolvedType =
    hasPasswordToggle && passwordVisible
      ? "text"
      : type;

  const isInvalid =
    invalid ||
    ariaInvalid === true ||
    ariaInvalid === "true" ||
    ariaInvalid === "grammar" ||
    ariaInvalid === "spelling";

  const inputElement = (
    <input
      {...props}
      ref={ref}
      type={resolvedType}
      disabled={disabled}
      aria-invalid={invalid ? true : ariaInvalid}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        isInvalid ? invalidClasses : "",
        hasPasswordToggle
          ? passwordPaddingClasses[size]
          : "",
        className
      )}
    />
  );

  if (!hasPasswordToggle) {
    return inputElement;
  }

  return (
    <div className="syrax:relative syrax:w-full">
      {inputElement}

      <button
        type="button"
        disabled={disabled}
        aria-label={
          passwordVisible
            ? hidePasswordLabel
            : showPasswordLabel
        }
        title={
          passwordVisible
            ? hidePasswordLabel
            : showPasswordLabel
        }
        className={cn(
          toggleClasses,
          toggleSizeClasses[size]
        )}
        onClick={() =>
          setPasswordVisible((value) => !value)
        }
      >
        {passwordVisible ? (
          <EyeOffIcon
            className={iconSizeClasses[size]}
            aria-hidden="true"
          />
        ) : (
          <EyeIcon
            className={iconSizeClasses[size]}
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
});

Input.displayName = "Input";