import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@syrax_cold/syrax-ui";

import Preview from "../components/Preview";

import PropertiesTable from "../components/PropertiesTable";

import {
  cardProperties,
  compositionProperties,
} from "../data/component-properties";

export default function CardPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Components / Card
        </span>

        <h1>Card</h1>

        <p>
          Flexible and composable containers for application content.
        </p>
      </header>

      <Preview
        title="Composition"
        description="Combine independent card sections."
        code={`<Card>
  <CardHeader>
    <CardTitle>Card title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>Your content here.</CardContent>
  <CardFooter>
    <Button>Continue</Button>
  </CardFooter>
</Card>`}
      >
        <div className="docs-center">
          <Card className="docs-card-demo">
            <CardHeader>
              <CardTitle>Card title</CardTitle>
              <CardDescription>
                Card description
              </CardDescription>
            </CardHeader>

            <CardContent>
              Your content here.
            </CardContent>

            <CardFooter>
              <Button>Continue</Button>
            </CardFooter>
          </Card>
        </div>
      </Preview>

      <Preview
        title="Variants"
        description="Available card appearances."
        code={`<Card variant="outline" />
<Card variant="elevated" />
<Card variant="filled" />
<Card variant="ghost" />`}
      >
        <div className="docs-grid cards-grid">
          {(
            ["outline", "elevated", "filled", "ghost"] as const
          ).map((variant) => (
            <Card key={variant} variant={variant}>
              <CardHeader>
                <CardTitle>{variant}</CardTitle>
                <CardDescription>
                  Card description
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Preview>

      <Preview
        title="Sizes"
        description="Control padding and spacing."
        code={`<Card size="sm" />
<Card size="md" />
<Card size="lg" />`}
      >
        <div className="docs-stack">
          <Card size="sm">
            <CardTitle>Small</CardTitle>
            <CardDescription>Compact card spacing</CardDescription>
          </Card>

          <Card size="md">
            <CardTitle>Medium</CardTitle>
            <CardDescription>Default card spacing</CardDescription>
          </Card>

          <Card size="lg">
            <CardTitle>Large</CardTitle>
            <CardDescription>Relaxed card spacing</CardDescription>
          </Card>
        </div>
      </Preview>

      <PropertiesTable
        properties={cardProperties}
        note="Also supports native HTML div properties."
      />

      <PropertiesTable
        title="Card Composition Properties"
        properties={compositionProperties}
        note="Shared by CardHeader, CardTitle, CardDescription, CardContent and CardFooter. Each component also supports the native properties of its underlying HTML element."
      />

    </article>
  );
}
