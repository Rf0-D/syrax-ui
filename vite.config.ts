import { defineConfig } from "vite";

export default defineConfig({
  root: "playground",

  base: "/syrax-ui/",

  resolve: {
    dedupe: [
      "react",
      "react-dom",
    ],
  },

  server: {
    port: 5173,
    open: true,
  },

  build: {
    outDir: "../playground-dist",
    emptyOutDir: true,
  },
});
