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
  title = "Properties",
  properties,
  note,
}: PropertiesTableProps) {
  return (
    <section className="properties-section">
      <h2>{title}</h2>

      <div className="properties-table-wrapper">
        <table
          className="properties-table"
          aria-label={title}
        >
          <thead>
            <tr>
              <th scope="col">Property</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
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
                      title="Required property"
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
                      ? "Required"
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
