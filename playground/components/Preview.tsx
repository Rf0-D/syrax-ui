import { useState } from "react";
import type { ReactNode } from "react";

interface PreviewProps {
  title: string;
  description?: string;
  code?: string;
  children: ReactNode;
}

export default function Preview({
  title,
  description,
  code,
  children,
}: PreviewProps) {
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
            Preview
          </button>

          {code && (
            <button
              type="button"
              className={showCode ? "tab active" : "tab"}
              aria-pressed={showCode}
              onClick={() => setShowCode(true)}
            >
              Code
            </button>
          )}
        </div>

        <div className="preview-content" hidden={showCode}>
          {children}
        </div>

        {showCode && (
          <pre className="code-block">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </section>
  );
}
