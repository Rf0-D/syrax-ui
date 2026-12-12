"use client";

import { forwardRef } from "react";

import { cn } from "../../utils/cn.js";

import type {
  CardProps,
  CardVariant,
  CardSize,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
} from "./card.types.js";

const baseClasses = [
  "syrax:flex",
  "syrax:flex-col",
  "syrax:box-border",
  "syrax:min-w-0",
  "syrax:rounded-(--syrax-card-radius)",
  "syrax:text-(color:--syrax-card-foreground)",
  "syrax:border",
  "syrax:border-solid",
].join(" ");

const variantClasses: Record<CardVariant, string> = {
  outline: [
    "syrax:bg-(--syrax-card)",
    "syrax:border-(color:--syrax-border)",
  ].join(" "),

  elevated: [
    "syrax:bg-(--syrax-card)",
    "syrax:border-transparent",
    "syrax:shadow-(--syrax-card-shadow)",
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

const sizeClasses: Record<CardSize, string> = {
  sm: "syrax:p-3 syrax:gap-3",
  md: "syrax:p-5 syrax:gap-4",
  lg: "syrax:p-6 syrax:gap-6",
};

/* Card */

export const Card = forwardRef<
  HTMLDivElement,
  CardProps
>(function Card(
  {
    variant = "outline",
    size = "md",
    className,
    ...props
  },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    />
  );
});

Card.displayName = "Card";

/* CardHeader */

export const CardHeader = forwardRef<
  HTMLDivElement,
  CardHeaderProps
>(function CardHeader(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "syrax:flex syrax:flex-col syrax:gap-1",
        className
      )}
    />
  );
});

CardHeader.displayName = "CardHeader";

/* CardTitle */

export const CardTitle = forwardRef<
  HTMLHeadingElement,
  CardTitleProps
>(function CardTitle(
  { className, ...props },
  ref
) {
  return (
    <h3
      {...props}
      ref={ref}
      className={cn(
        "syrax:m-0",
        "syrax:text-lg",
        "syrax:font-semibold",
        "syrax:leading-tight",
        className
      )}
    />
  );
});

CardTitle.displayName = "CardTitle";

/* CardDescription */

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(function CardDescription(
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

CardDescription.displayName = "CardDescription";

/* CardContent */

export const CardContent = forwardRef<
  HTMLDivElement,
  CardContentProps
>(function CardContent(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "syrax:min-w-0",
        "syrax:flex-1",
        className
      )}
    />
  );
});

CardContent.displayName = "CardContent";

/* CardFooter */

export const CardFooter = forwardRef<
  HTMLDivElement,
  CardFooterProps
>(function CardFooter(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "syrax:flex",
        "syrax:items-center",
        "syrax:flex-wrap",
        "syrax:gap-2",
        className
      )}
    />
  );
});

CardFooter.displayName = "CardFooter";