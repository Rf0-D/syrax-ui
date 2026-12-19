import type {
  DocsPaginationProps,
} from "./documentation.types";

import { useLanguage } from "../../i18n";

function Arrow({
  direction,
}: {
  direction: "left" | "right";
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
      {direction === "left" ? (
        <>
          <path d="m12 19-7-7 7-7" />
          <path d="M5 12h14" />
        </>
      ) : (
        <>
          <path d="m12 5 7 7-7 7" />
          <path d="M5 12h14" />
        </>
      )}
    </svg>
  );
}

export default function DocsPagination({
  previous,
  next,
}: DocsPaginationProps) {
  const { t } = useLanguage();

  if (!previous && !next) {
    return null;
  }

  return (
    <nav
      className="docs-pagination"
      aria-label={t("docs.paginationLabel")}
    >
      {previous ? (
        <a
          href={previous.href}
          className="docs-pagination-link"
        >
          <Arrow direction="left" />

          <div>
            <small>{t("docs.previous")}</small>

            <strong>{previous.title}</strong>

            {previous.description && (
              <span>
                {previous.description}
              </span>
            )}
          </div>
        </a>
      ) : (
        <div />
      )}

      {next ? (
        <a
          href={next.href}
          className="docs-pagination-link next"
        >
          <div>
            <small>{t("docs.next")}</small>

            <strong>{next.title}</strong>

            {next.description && (
              <span>
                {next.description}
              </span>
            )}
          </div>

          <Arrow direction="right" />
        </a>
      ) : (
        <div />
      )}
    </nav>
  );
}
