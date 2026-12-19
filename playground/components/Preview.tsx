import { useState } from "react";
import type { ReactNode } from "react";
import { useLanguage } from "../i18n";
import { LegacyCodeBlock } from "./documentation";
import type {
  DocsCodeLanguage,
} from "./documentation";

interface PreviewProps {
  title: string;
  description?: string;
  code?: string;
  codeLanguage?: DocsCodeLanguage;
  children: ReactNode;
}

export default function Preview({
  title,
  description,
  code,
  codeLanguage = "tsx",
  children,
}: PreviewProps) {
  const { t } = useLanguage();

  const [showCode, setShowCode] = useState(false);

  return (
    <section className="preview-section">
      <h2>{title}</h2>

      {description && (
        <p className="description">{description}</p>
      )}

      <div className="preview-container">
        <div className="preview-toolbar">
          <button
            type="button"
            className={!showCode ? "tab active" : "tab"}
            aria-pressed={!showCode}
            onClick={() => setShowCode(false)}
          >
            {t("preview.preview")}
          </button>

          {code && (
            <button
              type="button"
              className={showCode ? "tab active" : "tab"}
              aria-pressed={showCode}
              onClick={() => setShowCode(true)}
            >
              {t("preview.code")}
            </button>
          )}
        </div>

        <div className="preview-content" hidden={showCode}>
          {children}
        </div>

        {showCode && (
          <LegacyCodeBlock
            code={code ?? ""}
            language={codeLanguage}
          />
        )}
      </div>
    </section>
  );
}
