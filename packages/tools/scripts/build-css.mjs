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

const files = [
  "tokens.css",
  "infinite-list.css",
];

const contents = await Promise.all(
  files.map((filename) =>
    readFile(
      new URL(filename, sourceDirectory),
      "utf8"
    )
  )
);

await mkdir(outputDirectory, {
  recursive: true,
});

const css = [
  "/* Syrax Tools - Native styles */",
  ...contents,
].join("\n\n");

await writeFile(
  new URL("styles.css", outputDirectory),
  css,
  "utf8"
);

console.log(
  "[Syrax Tools] CSS build completed."
);
