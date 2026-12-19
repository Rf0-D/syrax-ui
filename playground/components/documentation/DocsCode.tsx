import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  DocsCodeProps,
} from "./documentation.types";

import { useLanguage } from "../../i18n";
import HighlightedCode from "./HighlightedCode";

type CopyStatus =
  | "idle"
  | "copied"
  | "error";

export default function DocsCode({
  code,
  language = "typescript",
  filename,
}: DocsCodeProps) {
  const { t } = useLanguage();

  const [status, setStatus] =
    useState<CopyStatus>("idle");

  const timeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(
      null
    );

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyCode() {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(code);

      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("idle");

      timeoutRef.current = null;
    }, 2000);
  }

  return (
    <div className="docs-code">
      <div className="docs-code-header">
        <div className="docs-code-meta">
          {filename && (
            <span className="docs-code-filename">
              {filename}
            </span>
          )}

          <span className="docs-code-language">
            {language}
          </span>
        </div>

        <button
          type="button"
          className="docs-code-copy"
          onClick={copyCode}
          aria-label={t("docs.copyCode")}
        >
          {status === "copied" ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m20 6-11 11-5-5" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect
                x="8"
                y="8"
                width="12"
                height="12"
                rx="2"
              />

              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
          )}

          <span aria-live="polite">
            {status === "copied"
              ? t("docs.copied")
              : status === "error"
                ? t("docs.copyFailed")
                : t("docs.copy")}
          </span>
        </button>
      </div>

      <pre tabIndex={0}>
        <HighlightedCode
          code={code}
          language={language}
        />
      </pre>
    </div>
  );
}
