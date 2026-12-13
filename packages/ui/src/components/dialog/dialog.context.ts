"use client";

import { createContext, useContext } from "react";

interface DialogContextValue {
  close: () => void;
}

export const DialogContext =
  createContext<DialogContextValue | null>(null);

export function useDialogContext(): DialogContextValue {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error(
      "Dialog components must be used within a Dialog."
    );
  }

  return context;
}
