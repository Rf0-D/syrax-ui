import type {
  DocsTableOfContentsProps,
} from "./documentation.types";

export default function DocsTableOfContents({
  headings,
  activeId,
  onNavigate,
}: DocsTableOfContentsProps) {
  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="docs-toc">
      <nav aria-label="On this page">
        <h2 className="docs-toc-title">
          On this page
        </h2>

        <ul className="docs-toc-list">
          {headings.map((heading) => {
            const active =
              activeId === heading.id;

            return (
              <li
                key={heading.id}
                data-level={heading.level}
              >
                <button
                  type="button"
                  className={
                    active
                      ? "docs-toc-link active"
                      : "docs-toc-link"
                  }
                  aria-current={
                    active
                      ? "location"
                      : undefined
                  }
                  onClick={() =>
                    onNavigate(heading.id)
                  }
                >
                  {heading.title}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
