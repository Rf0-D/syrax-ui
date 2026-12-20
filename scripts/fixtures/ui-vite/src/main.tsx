import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button, Card, Input } from "@syrax_cold/syrax-ui";
import "@syrax_cold/syrax-ui/styles.css";
import "./test.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <Card className="consumer-card">
        <Input aria-label="Consumer input" placeholder="Type here" />
        <Button className="consumer-button" onClick={() => setCount((value) => value + 1)}>
          Interactive count: {count}
        </Button>
      </Card>
      <section data-theme="dark">
        <Button variant="secondary">Dark theme</Button>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
);
