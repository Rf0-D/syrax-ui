import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  root: "playground",

  base: "/syrax-ui/",

  resolve: {
    alias: [
      {
        find: /^@cold\/syrax-ui$/,
        replacement: fileURLToPath(
          new URL("./dist/index.js", import.meta.url)
        ),
      },
      {
        find: "@cold/syrax-ui/styles.css",
        replacement: fileURLToPath(
          new URL("./dist/styles.css", import.meta.url)
        ),
      },
    ],

    dedupe: ["react", "react-dom"],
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
