import { useState } from "react";
import { Button } from "@cold/syrax-ui";

import Preview from "../components/Preview";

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
          <table className="props-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>variant</td>
                <td>ButtonVariant</td>
                <td>primary</td>
              </tr>
              <tr>
                <td>size</td>
                <td>sm | md | lg</td>
                <td>md</td>
              </tr>
              <tr>
                <td>loading</td>
                <td>boolean</td>
                <td>false</td>
              </tr>
              <tr>
                <td>disabled</td>
                <td>boolean</td>
                <td>false</td>
              </tr>
              <tr>
                <td>type</td>
                <td>button | submit | reset</td>
                <td>button</td>
              </tr>
              <tr>
                <td>className</td>
                <td>string</td>
                <td>undefined</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="description">
          Also supports native HTML button properties.
        </p>
      </section>
    </article>
  );
}
