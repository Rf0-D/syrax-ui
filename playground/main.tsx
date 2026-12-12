import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";

import "@cold/syrax-ui/styles.css";
import "./styles.css";
import "./styles/documentation.css";
import "@cold/syrax-ui/styles.css";

import "./styles.css";
import "./styles/documentation.css";
import "./styles/navigation.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);