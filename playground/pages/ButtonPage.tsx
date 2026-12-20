import { useState } from "react";
import { Button } from "@syrax_cold/syrax-ui";
import Preview from "../components/Preview";
import PropertiesTable from "../components/PropertiesTable";

import {
  buttonProperties,
} from "../data/component-properties";

export default function ButtonPage() {
  const [count, setCount] = useState(0);

  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Components / Button
        </span>

        <h1>Button</h1>

        <p>
          Native, accessible and customizable React button.
        </p>
      </header>

      <Preview
        title="Variants"
        description="Available visual variants."
        code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>`}
      >
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </Preview>

      <Preview
        title="Sizes"
        description="Three available component sizes."
        code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}
      >
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </Preview>

      <Preview
        title="States"
        description="Disabled and loading states."
        code={`<Button>Default</Button>
<Button disabled>Disabled</Button>
<Button loading>Loading</Button>`}
      >
        <Button>Default</Button>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
      </Preview>

      <Preview
        title="Events"
        description="Native React event handling."
        code={`<Button onClick={() => setCount(c => c + 1)}>
  Clicks: {count}
</Button>`}
      >
        <Button onClick={() => setCount(c => c + 1)}>
          Clicks: {count}
        </Button>

        <Button
          variant="outline"
          onClick={() => setCount(0)}
        >
          Reset
        </Button>
      </Preview>

      <section className="preview-section">
        <h2>Properties</h2>

        <div className="table-wrapper">
          <PropertiesTable
            properties={buttonProperties}
            note="Also supports native HTML button properties."
          />
        </div>

        <p className="description">
          Also supports native HTML button properties.
        </p>
      </section>
    </article>
  );
}
