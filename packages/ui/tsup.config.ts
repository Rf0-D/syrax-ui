import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],

  format: ["esm"],
  target: "es2022",
  outDir: "dist",

  dts: false,
  sourcemap: true,
  clean: true,
  treeshake: false,
  splitting: false,
  minify: false,

  banner: {
    js: '"use client";',
  },

  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "react/jsx-dev-runtime",
  ],
});