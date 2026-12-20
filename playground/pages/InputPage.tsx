import { Input, Field, FieldLabel, FieldMessage } from "@syrax_cold/syrax-ui";

import Preview from "../components/Preview";
import PropertiesTable from "../components/PropertiesTable";

import {
  inputProperties,
  fieldProperties,
  fieldLabelProperties,
  fieldDescriptionProperties,
  fieldMessageProperties,
} from "../data/component-properties";

export default function InputPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Components / Input
        </span>

        <h1>Input</h1>

        <p>
          Native, accessible and customizable React input component.
        </p>
      </header>

      <Preview
        title="Variants"
        description="Available visual variants."
        code={`<Field>
  <FieldLabel htmlFor="outline-input">Email</FieldLabel>
  <Input id="outline-input" variant="outline" placeholder="Outline" />
</Field>`}
      >
        <div className="docs-stack">
          <Field>
            <FieldLabel htmlFor="outline-input">Outline</FieldLabel>
            <Input id="outline-input" variant="outline" placeholder="Enter content" />
          </Field>

          <Field>
            <FieldLabel htmlFor="filled-input">Filled</FieldLabel>
            <Input id="filled-input" variant="filled" placeholder="Enter content" />
          </Field>

          <Field>
            <FieldLabel htmlFor="ghost-input">Ghost</FieldLabel>
            <Input id="ghost-input" variant="ghost" placeholder="Enter content" />
          </Field>
        </div>
      </Preview>

      <Preview
        title="Sizes"
        description="Three available sizes."
        code={`<Input size="sm" />
<Input size="md" />
<Input size="lg" />`}
      >
        <div className="docs-stack">
          <Field>
            <FieldLabel htmlFor="size-sm">Small</FieldLabel>
            <Input id="size-sm" size="sm" placeholder="Enter content" />
          </Field>

          <Field>
            <FieldLabel htmlFor="size-md">Medium</FieldLabel>
            <Input id="size-md" size="md" placeholder="Enter content" />
          </Field>

          <Field>
            <FieldLabel htmlFor="size-lg">Large</FieldLabel>
            <Input id="size-lg" size="lg" placeholder="Enter content" />
          </Field>
        </div>
      </Preview>

      <Preview
        title="Password visibility"
        description="Password input with an integrated visibility toggle."
        code={`<Field>
  <FieldLabel htmlFor="password-input">Password</FieldLabel>
  <Input
    id="password-input"
    type="password"
    placeholder="Enter your password"
  />
</Field>`}
      >
        <div className="docs-stack">
          <Field>
            <FieldLabel htmlFor="password-input">Password</FieldLabel>
            <Input
              id="password-input"
              type="password"
              placeholder="Enter your password"
            />
          </Field>
        </div>
      </Preview>

      <Preview
        title="Validation"
        description="Invalid state with helper or error message."
        code={`<Field>
  <FieldLabel htmlFor="required-field">Required field</FieldLabel>
  <Input
    id="required-field"
    invalid
    aria-invalid="true"
    aria-describedby="required-field-error"
    placeholder="Enter content"
  />
  <FieldMessage id="required-field-error" tone="error">
    This field is required.
  </FieldMessage>
</Field>`}
      >
        <div className="docs-stack">
          <Field>
            <FieldLabel htmlFor="required-field">
              Required field
            </FieldLabel>

            <Input
              id="required-field"
              invalid
              aria-invalid="true"
              aria-describedby="required-field-error"
              placeholder="Enter content"
            />

            <FieldMessage
              id="required-field-error"
              tone="error"
            >
              This field is required.
            </FieldMessage>
          </Field>
        </div>
      </Preview>

      <Preview
        title="States"
        description="Disabled and read-only states."
        code={`<Input disabled />
<Input readOnly defaultValue="Read only" />`}
      >
        <div className="docs-stack">
          <Field>
            <FieldLabel htmlFor="disabled-field">Disabled</FieldLabel>
            <Input
              id="disabled-field"
              disabled
              placeholder="Enter content"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="readonly-field">Read only</FieldLabel>
            <Input
              id="readonly-field"
              readOnly
              defaultValue="Read only value"
            />
          </Field>
        </div>
      </Preview>

      <PropertiesTable
        properties={inputProperties}
        note="Also supports native HTML input properties, except the numeric size attribute."
      />

      <PropertiesTable
        title="Field Properties"
        properties={fieldProperties}
        note="Also supports native HTML div properties."
      />

      <PropertiesTable
        title="FieldLabel Properties"
        properties={fieldLabelProperties}
        note="Also supports native HTML label properties."
      />

      <PropertiesTable
        title="FieldDescription Properties"
        properties={fieldDescriptionProperties}
        note="Also supports native HTML paragraph properties."
      />

      <PropertiesTable
        title="FieldMessage Properties"
        properties={fieldMessageProperties}
        note="Use aria-describedby on the input to associate validation messages."
      />

    </article>
  );
}
