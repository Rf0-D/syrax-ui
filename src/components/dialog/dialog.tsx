"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

import type { MouseEvent } from "react";

import { cn } from "../../utils/cn.js";

import {
  DialogContext,
  useDialogContext,
} from "./dialog.context.js";

import type {
  DialogProps,
  DialogSize,
  DialogHeaderProps,
  DialogTitleProps,
  DialogDescriptionProps,
  DialogContentProps,
  DialogFooterProps,
  DialogCloseProps,
} from "./dialog.types.js";

/* ========================================
   Styles
   ======================================== */

const baseClasses = [
  "syrax:fixed",
  "syrax:inset-0",
  "syrax:m-auto",
  "syrax:box-border",
  "syrax:w-[calc(100%-2rem)]",
  "syrax:max-h-[calc(100dvh-2rem)]",
  "syrax:overflow-y-auto",
  "syrax:overscroll-contain",
  "syrax:border",
  "syrax:border-solid",
  "syrax:border-(color:--syrax-dialog-border)",
  "syrax:rounded-(--syrax-dialog-radius)",
  "syrax:bg-(--syrax-dialog-background)",
  "syrax:text-(color:--syrax-dialog-foreground)",
  "syrax:shadow-(--syrax-dialog-shadow)",
  "syrax:backdrop:bg-(--syrax-dialog-backdrop)",
  "syrax:p-6",
].join(" ");

const sizeClasses: Record<DialogSize, string> = {
  sm: "syrax:max-w-(--syrax-dialog-width-sm)",
  md: "syrax:max-w-(--syrax-dialog-width-md)",
  lg: "syrax:max-w-(--syrax-dialog-width-lg)",
  xl: "syrax:max-w-(--syrax-dialog-width-xl)",
};

/* ========================================
   Dialog
   ======================================== */

export const Dialog = forwardRef<
  HTMLDialogElement,
  DialogProps
>(function Dialog(
  {
    open,
    onOpenChange,
    size = "md",
    closeOnEscape = true,
    closeOnBackdrop = true,
    className,
    children,
    onCancel,
    onClose,
    onClick,
    onPointerDown,
    ...props
  },
  ref
) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const pointerStartedOutside = useRef(false);

  useImperativeHandle(
    ref,
    () => dialogRef.current!,
    []
  );

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function requestClose() {
    onOpenChange(false);
  }

  function isOutside(
    dialog: HTMLDialogElement,
    clientX: number,
    clientY: number
  ) {
    const rect = dialog.getBoundingClientRect();

    return (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  }

  function handleBackdropClick(
    event: MouseEvent<HTMLDialogElement>
  ) {
    const startedOutside =
      pointerStartedOutside.current;

    pointerStartedOutside.current = false;

    if (
      !closeOnBackdrop ||
      !startedOutside ||
      event.target !== event.currentTarget
    ) {
      return;
    }

    if (
      isOutside(
        event.currentTarget,
        event.clientX,
        event.clientY
      )
    ) {
      requestClose();
    }
  }

  return (
    <DialogContext.Provider
      value={{ close: requestClose }}
    >
      <dialog
        {...props}
        ref={dialogRef}
        className={cn(
          baseClasses,
          sizeClasses[size],
          className
        )}
        onCancel={(event) => {
          onCancel?.(event);

          const prevented = event.defaultPrevented;

          event.preventDefault();

          if (!prevented && closeOnEscape) {
            requestClose();
          }
        }}
        onClose={(event) => {
          onClose?.(event);

          if (
            open &&
            !event.currentTarget.open
          ) {
            onOpenChange(false);
          }
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event);

          pointerStartedOutside.current =
            !event.defaultPrevented &&
            event.target === event.currentTarget &&
            isOutside(
              event.currentTarget,
              event.clientX,
              event.clientY
            );
        }}
        onClick={(event) => {
          onClick?.(event);

          if (!event.defaultPrevented) {
            handleBackdropClick(event);
          } else {
            pointerStartedOutside.current = false;
          }
        }}
      >
        <div className="syrax:flex syrax:flex-col syrax:gap-5">
          {children}
        </div>
      </dialog>
    </DialogContext.Provider>
  );
});

Dialog.displayName = "Dialog";

/* ========================================
   DialogHeader
   ======================================== */

export const DialogHeader = forwardRef<
  HTMLDivElement,
  DialogHeaderProps
>(function DialogHeader(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "syrax:flex",
        "syrax:flex-col",
        "syrax:gap-2",
        className
      )}
    />
  );
});

DialogHeader.displayName = "DialogHeader";

/* ========================================
   DialogTitle
   ======================================== */

export const DialogTitle = forwardRef<
  HTMLHeadingElement,
  DialogTitleProps
>(function DialogTitle(
  { className, ...props },
  ref
) {
  return (
    <h2
      {...props}
      ref={ref}
      className={cn(
        "syrax:m-0",
        "syrax:text-xl",
        "syrax:font-semibold",
        "syrax:leading-tight",
        className
      )}
    />
  );
});

DialogTitle.displayName = "DialogTitle";

/* ========================================
   DialogDescription
   ======================================== */

export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(function DialogDescription(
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

DialogDescription.displayName =
  "DialogDescription";

/* ========================================
   DialogContent
   ======================================== */

export const DialogContent = forwardRef<
  HTMLDivElement,
  DialogContentProps
>(function DialogContent(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "syrax:flex",
        "syrax:min-w-0",
        "syrax:flex-col",
        "syrax:gap-4",
        className
      )}
    />
  );
});

DialogContent.displayName = "DialogContent";

/* ========================================
   DialogFooter
   ======================================== */

export const DialogFooter = forwardRef<
  HTMLDivElement,
  DialogFooterProps
>(function DialogFooter(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "syrax:flex",
        "syrax:flex-wrap",
        "syrax:items-center",
        "syrax:justify-end",
        "syrax:gap-2",
        "syrax:pt-2",
        className
      )}
    />
  );
});

DialogFooter.displayName = "DialogFooter";

/* ========================================
   DialogClose
   ======================================== */

export const DialogClose = forwardRef<
  HTMLButtonElement,
  DialogCloseProps
>(function DialogClose(
  {
    className,
    children,
    onClick,
    "aria-label": ariaLabel = "Close dialog",
    ...props
  },
  ref
) {
  const { close } = useDialogContext();

  return (
    <button
      {...props}
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      className={cn(
        "syrax:inline-flex",
        "syrax:items-center",
        "syrax:justify-center",
        "syrax:box-border",
        "syrax:size-8",
        "syrax:p-0",
        "syrax:border-0",
        "syrax:bg-transparent",
        "syrax:rounded-(--syrax-radius)",
        "syrax:cursor-pointer",
        "syrax:text-(color:--syrax-muted-foreground)",
        "syrax:enabled:hover:bg-(--syrax-muted)",
        "syrax:enabled:hover:text-(color:--syrax-foreground)",
        "syrax:focus-visible:outline-solid",
        "syrax:focus-visible:outline-2",
        "syrax:focus-visible:outline-(color:--syrax-ring)",
        "syrax:disabled:opacity-50",
        "syrax:disabled:cursor-not-allowed",
        className
      )}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          close();
        }
      }}
    >
      {children ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m6 6 12 12" />
          <path d="M18 6 6 18" />
        </svg>
      )}
    </button>
  );
});

DialogClose.displayName = "DialogClose";
