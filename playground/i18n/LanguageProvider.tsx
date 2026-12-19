import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";

import en from "./locales/en";
import es from "./locales/es";

import type { Language } from "./types";

export type MessageKey = keyof typeof en;

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: MessageKey) => string;
}

export const LanguageContext =
  createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "syrax-docs-language-v1";

function readStoredLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === "es"
      ? "es"
      : "en";
  } catch {
    return "en";
  }
}

export default function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, setLanguageState] =
    useState<Language>(readStoredLanguage);

  const setLanguage = useCallback(
    (nextLanguage: Language) => {
      setLanguageState(nextLanguage);

      try {
        localStorage.setItem(
          STORAGE_KEY,
          nextLanguage
        );
      } catch {
        // Language switching remains available when
        // storage is disabled.
      }
    },
    []
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback(
    (key: MessageKey) =>
      (language === "es" ? es : en)[key],
    [language]
  );

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

