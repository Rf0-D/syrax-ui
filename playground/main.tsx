import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import { LanguageProvider } from "./i18n";

/* ========================================
   Syrax package styles
   ======================================== */

import "@syrax_cold/syrax-ui/styles.css";
import "@syrax_cold/syrax-tools/styles.css";

/* ========================================
   Playground styles
   ======================================== */

import "./styles.css";
import "./styles/documentation.css";
import "./styles/navigation.css";

/* ========================================
   Application entry point
   ======================================== */

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

createRoot(root).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
);
