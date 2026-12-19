import { useLanguage } from "../i18n";

export interface PropertyDefinition {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
  required?: boolean;
}

interface PropertiesTableProps {
  title?: string;
  properties: readonly PropertyDefinition[];
  note?: string;
}

export default function PropertiesTable({
  title,
  properties,
  note,
}: PropertiesTableProps) {
  const { t } = useLanguage();
  const resolvedTitle = title ?? t("properties.title");

  return (
    <section className="properties-section">
      <h2>{resolvedTitle}</h2>

      <div className="properties-table-wrapper">
        <table
          className="properties-table"
          aria-label={resolvedTitle}
        >
          <thead>
            <tr>
              <th scope="col">{t("properties.property")}</th>
              <th scope="col">{t("properties.type")}</th>
              <th scope="col">{t("properties.default")}</th>
              <th scope="col">{t("properties.description")}</th>
            </tr>
          </thead>

          <tbody>
            {properties.map((property) => (
              <tr key={property.name}>
                <td>
                  <code>{property.name}</code>

                  {property.required && (
                    <span
                      className="property-required"
                      title={t("properties.requiredTitle")}
                    >
                      *
                    </span>
                  )}
                </td>

                <td>
                  <code>{property.type}</code>
                </td>

                <td>
                  <code>
                    {property.required
                      ? t("properties.required")
                      : property.defaultValue ?? "undefined"}
                  </code>
                </td>

                <td className="property-description">
                  {property.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {note && (
        <p className="properties-note">
          {note}
        </p>
      )}
    </section>
  );
}
