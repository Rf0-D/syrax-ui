import type {
  DocsCalloutProps,
  DocsCalloutVariant,
} from "./documentation.types";

import { useLanguage } from "../../i18n";

function CalloutIcon({
  variant,
}: {
  variant: DocsCalloutVariant;
}) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {variant === "warning" ||
      variant === "danger" ? (
        <>
          <path d="M10.3 4.8 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.8a2 2 0 0 0-3.4 0Z" />

          <path d="M12 9v4" />

          <path d="M12 17h.01" />
        </>
      ) : variant === "tip" ? (
        <>
          <circle
            cx="12"
            cy="12"
            r="9"
          />

          <path d="m8 12 3 3 5-6" />
        </>
      ) : (
        <>
          <circle
            cx="12"
            cy="12"
            r="9"
          />

          <path d="M12 11v5" />

          <path d="M12 7h.01" />
        </>
      )}
    </svg>
  );
}

export default function DocsCallout({
  variant = "info",
  title,
  children,
}: DocsCalloutProps) {
  const { t } = useLanguage();

  const defaultTitles: Record<
    DocsCalloutVariant,
    string
  > = {
    info: t("docs.information"),
    tip: t("docs.tip"),
    warning: t("docs.warning"),
    danger: t("docs.important"),
  };

  return (
    <aside
      className="docs-callout"
      data-variant={variant}
    >
      <div className="docs-callout-icon">
        <CalloutIcon variant={variant} />
      </div>

      <div className="docs-callout-content">
        <strong>
          {title ?? defaultTitles[variant]}
        </strong>

        <div className="docs-callout-body">
          {children}
        </div>
      </div>
    </aside>
  );
}
