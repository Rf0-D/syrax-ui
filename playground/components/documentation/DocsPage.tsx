import type {
  DocsPageProps,
} from "./documentation.types";

export default function DocsPage({
  title,
  description,
  breadcrumb,
  children,
}: DocsPageProps) {
  return (
    <article className="documentation docs-page">
      <header className="docs-page-header">
        {breadcrumb && (
          <span className="docs-breadcrumb">
            {breadcrumb}
          </span>
        )}

        <h1>{title}</h1>

        {description && (
          <p className="docs-page-description">
            {description}
          </p>
        )}
      </header>

      <div className="docs-page-body">
        {children}
      </div>
    </article>
  );
}
