import type {
  DocsSectionProps,
} from "./documentation.types";

export default function DocsSection({
  id,
  title,
  description,
  children,
}: DocsSectionProps) {
  return (
    <section
      className="docs-section"
      aria-labelledby={id}
    >
      <h2 id={id} data-docs-heading>
        {title}
      </h2>

      {description && (
        <p className="docs-section-description">
          {description}
        </p>
      )}

      <div className="docs-section-body">
        {children}
      </div>
    </section>
  );
}
