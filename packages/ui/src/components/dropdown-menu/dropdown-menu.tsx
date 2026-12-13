"use client";

import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import type {
  KeyboardEvent,
  CSSProperties,
} from "react";

import { cn } from "../../utils/cn.js";
import { Button } from "../button/button.js";

import {
  DropdownMenuContext,
  useDropdownMenuContext,
} from "./dropdown-menu.context.js";

import type {
  DropdownMenuProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuLabelProps,
  DropdownMenuSeparatorProps,
  DropdownMenuGroupProps,
  DropdownMenuShortcutProps,
} from "./dropdown-menu.types.js";

/* ========================================
   Utilities
   ======================================== */

function getMenuItems(
  content: HTMLDivElement
): HTMLButtonElement[] {
  return Array.from(
    content.querySelectorAll<HTMLButtonElement>(
      '[role="menuitem"]:not(:disabled)'
    )
  ).filter((item) => item.getClientRects().length > 0);
}

/* ========================================
   DropdownMenu
   ======================================== */

export function DropdownMenu({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
}: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] =
    useState(defaultOpen);

  const isControlled =
    controlledOpen !== undefined;

  const open = controlledOpen ?? internalOpen;

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const contentRef =
    useRef<HTMLDivElement>(null);

  const initialFocus =
    useRef<"first" | "last">("first");

  const triggerId = useId();
  const contentId = useId();

  function setOpen(nextOpen: boolean) {
    if (nextOpen === open) {
      return;
    }

    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  }

  function close(restoreFocus = true) {
    setOpen(false);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  return (
    <DropdownMenuContext.Provider
      value={{
        open,
        setOpen,
        close,
        triggerRef,
        contentRef,
        triggerId,
        contentId,
        initialFocus,
      }}
    >
      {children}
    </DropdownMenuContext.Provider>
  );
}

/* ========================================
   DropdownMenuTrigger
   ======================================== */

export const DropdownMenuTrigger = forwardRef<
  HTMLButtonElement,
  DropdownMenuTriggerProps
>(function DropdownMenuTrigger(
  {
    children,
    className,
    variant = "outline",
    showChevron = true,
    onClick,
    onKeyDown,
    ...props
  },
  ref
) {
  const {
    open,
    setOpen,
    triggerRef,
    contentRef,
    triggerId,
    contentId,
    initialFocus,
  } = useDropdownMenuContext();

  useImperativeHandle(
    ref,
    () => triggerRef.current!,
    []
  );

  return (
    <Button
      {...props}
      ref={triggerRef}
      id={triggerId}
      type="button"
      variant={variant}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={contentId}
      className={cn(
        "syrax:gap-2",
        className
      )}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          initialFocus.current = "first";
          setOpen(!open);
        }
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);

        if (event.defaultPrevented) {
          return;
        }

        if (
          event.key === "ArrowDown" ||
          event.key === "ArrowUp"
        ) {
          event.preventDefault();

          const focusLast =
            event.key === "ArrowUp";

          initialFocus.current =
            focusLast ? "last" : "first";

          if (open && contentRef.current) {
            const items =
              getMenuItems(contentRef.current);

            const item = focusLast
              ? items[items.length - 1]
              : items[0];

            item?.focus();
          } else {
            setOpen(true);
          }
        }
      }}
    >
      {children}

      {showChevron && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
          className={cn(
            "syrax:size-4",
            "syrax:shrink-0",
            "syrax:transition-transform",
            "syrax:motion-reduce:transition-none",
            open ? "syrax:rotate-180" : ""
          )}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      )}
    </Button>
  );
});

DropdownMenuTrigger.displayName =
  "DropdownMenuTrigger";

/* ========================================
   DropdownMenuContent
   ======================================== */

export const DropdownMenuContent = forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>(function DropdownMenuContent(
  {
    align = "start",
    side = "bottom",
    sideOffset = 6,
    className,
    style,
    onKeyDown,
    children,
    ...props
  },
  ref
) {
  const {
    open,
    close,
    triggerRef,
    contentRef,
    triggerId,
    contentId,
    initialFocus,
  } = useDropdownMenuContext();

  const typeahead = useRef("");
  const lastTypeTime = useRef(0);

  useImperativeHandle(
    ref,
    () => contentRef.current!,
    []
  );

  const positioningStyles: CSSProperties = {
    ...style,
    position: "fixed",
    inset: "auto",
    margin: 0,
  };

  /* Synchronize native popover */

  useLayoutEffect(() => {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    if (open) {
      if (!content.matches(":popover-open")) {
        content.showPopover();
      }
    } else if (content.matches(":popover-open")) {
      content.hidePopover();
    }
  }, [open, contentRef]);

  /* Position the menu */

  useLayoutEffect(() => {
    if (!open) {
      return;
    }

    const content = contentRef.current;
    const trigger = triggerRef.current;

    if (!content || !trigger) {
      return;
    }

    const menuElement = content;
    const triggerElement = trigger;

    function updatePosition() {
      const padding = 8;

      const viewportWidth =
        document.documentElement.clientWidth;

      const viewportHeight =
        document.documentElement.clientHeight;

      const triggerRect =
        triggerElement.getBoundingClientRect();

      menuElement.style.maxWidth =
        `min(var(--syrax-dropdown-max-width), ${Math.max(0, viewportWidth - padding * 2)}px)`;

      menuElement.style.minWidth =
        `min(var(--syrax-dropdown-min-width), ${Math.max(0, viewportWidth - padding * 2)}px)`;

      const below = Math.max(
        0,
        viewportHeight -
          triggerRect.bottom -
          sideOffset -
          padding
      );

      const above = Math.max(
        0,
        triggerRect.top -
          sideOffset -
          padding
      );

      const desiredHeight =
        menuElement.scrollHeight +
        menuElement.offsetHeight -
        menuElement.clientHeight;

      let resolvedSide = side;

      if (
        side === "bottom" &&
        desiredHeight > below &&
        above > below
      ) {
        resolvedSide = "top";
      }

      if (
        side === "top" &&
        desiredHeight > above &&
        below > above
      ) {
        resolvedSide = "bottom";
      }

      menuElement.style.maxHeight =
        `${resolvedSide === "bottom" ? below : above}px`;

      const menuRect =
        menuElement.getBoundingClientRect();

      const rtl =
        getComputedStyle(triggerElement).direction ===
        "rtl";

      let left = triggerRect.left;

      if (align === "center") {
        left =
          triggerRect.left +
          (triggerRect.width - menuRect.width) / 2;
      } else if (
        (align === "end" && !rtl) ||
        (align === "start" && rtl)
      ) {
        left =
          triggerRect.right - menuRect.width;
      }

      const top =
        resolvedSide === "bottom"
          ? triggerRect.bottom + sideOffset
          : triggerRect.top -
            menuRect.height -
            sideOffset;

      left = Math.max(
        padding,
        Math.min(
          left,
          viewportWidth -
            menuRect.width -
            padding
        )
      );

      menuElement.style.left = `${left}px`;

      menuElement.style.top =
        `${Math.max(padding, top)}px`;

      menuElement.dataset.side = resolvedSide;
    }

    updatePosition();

    window.addEventListener(
      "resize",
      updatePosition
    );

    window.addEventListener(
      "scroll",
      updatePosition,
      true
    );

    const observer =
      new ResizeObserver(updatePosition);

    observer.observe(triggerElement);
    observer.observe(menuElement);

    return () => {
      window.removeEventListener(
        "resize",
        updatePosition
      );

      window.removeEventListener(
        "scroll",
        updatePosition,
        true
      );

      observer.disconnect();
    };
  }, [
    open,
    align,
    side,
    sideOffset,
    triggerRef,
    contentRef,
  ]);

  /* Initial focus */

  useLayoutEffect(() => {
    if (!open || !contentRef.current) {
      return;
    }

    typeahead.current = "";

    const items =
      getMenuItems(contentRef.current);

    const item =
      initialFocus.current === "last"
        ? items[items.length - 1]
        : items[0];

    if (item) {
      item.focus({ preventScroll: true });
    } else {
      contentRef.current.focus({
        preventScroll: true,
      });
    }
  }, [open, contentRef, initialFocus]);

  /* Outside interactions */

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(
      event: PointerEvent
    ) {
      const target = event.target;

      if (!(target instanceof Node)) {
        return;
      }

      if (
        contentRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }

      close(false);
    }

    function handleFocusIn(event: FocusEvent) {
      const target = event.target;

      if (!(target instanceof Node)) {
        return;
      }

      if (
        contentRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }

      close(false);
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    document.addEventListener(
      "focusin",
      handleFocusIn
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      document.removeEventListener(
        "focusin",
        handleFocusIn
      );
    };
  }, [
    open,
    close,
    contentRef,
    triggerRef,
  ]);

  /* Keyboard navigation */

  function handleKeyboard(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    onKeyDown?.(event);

    if (event.defaultPrevented) {
      return;
    }

    const items =
      getMenuItems(event.currentTarget);

    const index = items.findIndex(
      (item) => item === document.activeElement
    );

    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();

        const next =
          (index + 1) % items.length;

        items[next]?.focus();
        return;
      }

      case "ArrowUp": {
        event.preventDefault();

        const previous =
          index <= 0
            ? items.length - 1
            : index - 1;

        items[previous]?.focus();
        return;
      }

      case "Home":
        event.preventDefault();
        items[0]?.focus();
        return;

      case "End":
        event.preventDefault();
        items[items.length - 1]?.focus();
        return;

      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        close();
        return;

      case "Tab":
        // Restore focus to the trigger so the
        // browser can continue normal tab order.
        close();
        return;

      default:
        break;
    }

    /* Search items by typing */

    if (
      event.key.length !== 1 ||
      event.key === " " ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey
    ) {
      return;
    }

    const now = Date.now();

    if (now - lastTypeTime.current > 700) {
      typeahead.current = "";
    }

    lastTypeTime.current = now;

    typeahead.current +=
      event.key.toLowerCase();

    const search = typeahead.current;

    const ordered = [
      ...items.slice(index + 1),
      ...items.slice(0, index + 1),
    ];

    const match = ordered.find((item) =>
      (item.textContent ?? "")
        .trim()
        .toLowerCase()
        .startsWith(search)
    );

    if (match) {
      event.preventDefault();
      match.focus();
    }
  }

  return (
    <div
      {...props}
      ref={contentRef}
      id={contentId}
      popover="manual"
      role="menu"
      aria-labelledby={triggerId}
      tabIndex={-1}
      data-state={open ? "open" : "closed"}
      style={positioningStyles}
      onKeyDown={handleKeyboard}
      className={cn(
        "syrax:box-border",
        "syrax:min-w-(--syrax-dropdown-min-width)",
        "syrax:max-w-(--syrax-dropdown-max-width)",
        "syrax:overflow-y-auto",
        "syrax:overscroll-contain",
        "syrax:rounded-(--syrax-dropdown-radius)",
        "syrax:border",
        "syrax:border-solid",
        "syrax:border-(color:--syrax-dropdown-border)",
        "syrax:bg-(--syrax-dropdown-background)",
        "syrax:text-(color:--syrax-dropdown-foreground)",
        "syrax:shadow-(--syrax-dropdown-shadow)",
        "syrax:p-1",
        className
      )}
    >
      {children}
    </div>
  );
});

DropdownMenuContent.displayName =
  "DropdownMenuContent";

/* ========================================
   DropdownMenuItem
   ======================================== */

export const DropdownMenuItem = forwardRef<
  HTMLButtonElement,
  DropdownMenuItemProps
>(function DropdownMenuItem(
  {
    variant = "default",
    closeOnSelect = true,
    className,
    children,
    onClick,
    onSelect,
    disabled,
    ...props
  },
  ref
) {
  const { close } = useDropdownMenuContext();

  return (
    <button
      {...props}
      ref={ref}
      type="button"
      role="menuitem"
      tabIndex={-1}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      className={cn(
        "syrax:flex",
        "syrax:w-full",
        "syrax:box-border",
        "syrax:min-h-9",
        "syrax:items-center",
        "syrax:gap-2",
        "syrax:rounded-(--syrax-dropdown-item-radius)",
        "syrax:border-0",
        "syrax:bg-transparent",
        "syrax:px-3",
        "syrax:py-2",
        "syrax:text-start",
        "syrax:text-sm",
        "syrax:font-[inherit]",
        "syrax:cursor-pointer",
        "syrax:enabled:hover:bg-(--syrax-dropdown-hover)",
        "syrax:focus-visible:bg-(--syrax-dropdown-hover)",
        "syrax:focus-visible:outline-solid",
        "syrax:focus-visible:outline-1",
        "syrax:focus-visible:outline-(color:--syrax-ring)",
        "syrax:disabled:opacity-50",
        "syrax:disabled:cursor-not-allowed",
        variant === "destructive"
          ? "syrax:text-(color:--syrax-destructive)"
          : "syrax:text-(color:--syrax-dropdown-foreground)",
        className
      )}
      onClick={(event) => {
        onClick?.(event);

        if (event.defaultPrevented || disabled) {
          return;
        }

        if (closeOnSelect) {
          close();
        }

        onSelect?.();
      }}
    >
      {children}
    </button>
  );
});

DropdownMenuItem.displayName =
  "DropdownMenuItem";

/* ========================================
   DropdownMenuLabel
   ======================================== */

export const DropdownMenuLabel = forwardRef<
  HTMLDivElement,
  DropdownMenuLabelProps
>(function DropdownMenuLabel(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      className={cn(
        "syrax:px-3",
        "syrax:py-2",
        "syrax:text-xs",
        "syrax:font-semibold",
        "syrax:text-(color:--syrax-muted-foreground)",
        className
      )}
    />
  );
});

DropdownMenuLabel.displayName =
  "DropdownMenuLabel";

/* ========================================
   DropdownMenuSeparator
   ======================================== */

export const DropdownMenuSeparator = forwardRef<
  HTMLDivElement,
  DropdownMenuSeparatorProps
>(function DropdownMenuSeparator(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      role="separator"
      aria-orientation="horizontal"
      className={cn(
        "syrax:my-1",
        "syrax:h-px",
        "syrax:bg-(--syrax-dropdown-border)",
        className
      )}
    />
  );
});

DropdownMenuSeparator.displayName =
  "DropdownMenuSeparator";

/* ========================================
   DropdownMenuGroup
   ======================================== */

export const DropdownMenuGroup = forwardRef<
  HTMLDivElement,
  DropdownMenuGroupProps
>(function DropdownMenuGroup(
  { className, ...props },
  ref
) {
  return (
    <div
      {...props}
      ref={ref}
      role="group"
      className={cn(
        "syrax:flex",
        "syrax:flex-col",
        "syrax:gap-0.5",
        className
      )}
    />
  );
});

DropdownMenuGroup.displayName =
  "DropdownMenuGroup";

/* ========================================
   DropdownMenuShortcut
   ======================================== */

export const DropdownMenuShortcut = forwardRef<
  HTMLSpanElement,
  DropdownMenuShortcutProps
>(function DropdownMenuShortcut(
  { className, ...props },
  ref
) {
  return (
    <span
      {...props}
      ref={ref}
      className={cn(
        "syrax:ms-auto",
        "syrax:text-xs",
        "syrax:tracking-wide",
        "syrax:text-(color:--syrax-muted-foreground)",
        className
      )}
    />
  );
});

DropdownMenuShortcut.displayName =
  "DropdownMenuShortcut";