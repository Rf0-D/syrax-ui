import {
  mkdir,
  readFile,
  writeFile,
} from "node:fs/promises";

const sourceDirectory = new URL(
  "../src/styles/",
  import.meta.url
);

const outputDirectory = new URL(
  "../dist/",
  import.meta.url
);

const layers = [
  {
    name: "syrax-tools-theme",
    filename: "tokens.css",
  },
  {
    name: "syrax-tools-components",
    filename: "infinite-list.css",
  },
];

const contents = await Promise.all(
  layers.map(async ({ name, filename }) => {
    const content = await readFile(
      new URL(filename, sourceDirectory),
      "utf8"
    );

    return `@layer ${name} {\n${content.trim()}\n}`;
  })
);

await mkdir(outputDirectory, {
  recursive: true,
});

const layerOrder = layers
  .map(({ name }) => name)
  .join(", ");

const css = [
  "/* Syrax Tools - Native styles */",
  `@layer ${layerOrder};`,
  ...contents,
].join("\n\n");

await writeFile(
  new URL("styles.css", outputDirectory),
  `${css}\n`,
  "utf8"
);

console.log(
  "[Syrax Tools] CSS build completed."
);
