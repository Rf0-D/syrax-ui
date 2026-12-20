import {
  copyFile,
  mkdir,
  readFile,
  writeFile,
} from "node:fs/promises";

const packageDirectory = new URL("../", import.meta.url);
const outputDirectory = new URL("dist/", packageDirectory);
const uiOutputDirectory = new URL("ui/", outputDirectory);
const toolsOutputDirectory = new URL("tools/", outputDirectory);
const uiStyles = new URL("../ui/dist/styles.css", packageDirectory);
const toolsStyles = new URL("../tools/dist/styles.css", packageDirectory);

await Promise.all([
  mkdir(uiOutputDirectory, { recursive: true }),
  mkdir(toolsOutputDirectory, { recursive: true }),
]);

const [uiCss, toolsCss] = await Promise.all([
  readFile(uiStyles, "utf8"),
  readFile(toolsStyles, "utf8"),
]);

await Promise.all([
  copyFile(uiStyles, new URL("styles.css", uiOutputDirectory)),
  copyFile(toolsStyles, new URL("styles.css", toolsOutputDirectory)),
  writeFile(
    new URL("styles.css", outputDirectory),
    [
      "/* @syrax_cold/syrax-ui */",
      uiCss.trim(),
      "",
      "/* @syrax_cold/syrax-tools */",
      toolsCss.trim(),
      "",
    ].join("\n"),
    "utf8",
  ),
]);

console.log("[@syrax_cold/syrax] Combined and selective CSS built.");
