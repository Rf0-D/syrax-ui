import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button as RootButton } from "@syrax_cold/syrax";
import { Button } from "@syrax_cold/syrax/ui";
import "@syrax_cold/syrax/styles.css";

function App() {
  const [active, setActive] = useState(false);

  return (
    <main>
      <Button className="consumer-button" onClick={() => setActive((value) => !value)}>
        {active ? "Active" : "Inactive"}
      </Button>
      <RootButton variant="secondary">Safe root export</RootButton>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
);
