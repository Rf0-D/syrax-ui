export const supportedLanguages = ["en", "es"] as const;

export type Language =
  (typeof supportedLanguages)[number];

export interface LanguageOption {
  code: Language;
  label: string;
  shortLabel: string;
}

