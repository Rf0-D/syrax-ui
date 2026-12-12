import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  root: "playground",

  base: "/uix/",

  resolve: {
    alias: [
      {
        find: /^@cold\/uix$/,
        replacement: fileURLToPath(
          new URL("./dist/index.js", import.meta.url)
        ),
      },
      {
        find: "@cold/uix/styles.css",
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
