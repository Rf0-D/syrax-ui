import { access, readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const repositoryLicense = await readFile(resolve(root, "LICENSE"), "utf8");
const packages = ["ui", "tools", "syrax"];
const expected = {
  ui: "@syrax_cold/syrax-ui",
  tools: "@syrax_cold/syrax-tools",
  syrax: "@syrax_cold/syrax",
};

function collectExportTargets(value, targets = []) {
  if (typeof value === "string") {
    targets.push(value);
    return targets;
  }

  for (const nested of Object.values(value)) {
    collectExportTargets(nested, targets);
  }

  return targets;
}

for (const directory of packages) {
  const packageRoot = resolve(root, "packages", directory);
  const manifestPath = resolve(packageRoot, "package.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

  if (manifest.name !== expected[directory]) {
    throw new Error(`${directory}: unexpected package name ${manifest.name}`);
  }

  if (manifest.private === true) {
    throw new Error(`${manifest.name}: distributable package is private`);
  }

  if (manifest.publishConfig?.access !== "public") {
    throw new Error(`${manifest.name}: public access is not configured`);
  }

  if (manifest.publishConfig?.registry !== "https://registry.npmjs.org/") {
    throw new Error(`${manifest.name}: npm registry is not explicit`);
  }

  if (manifest.license !== "MIT") {
    throw new Error(`${manifest.name}: license must be MIT`);
  }

  await access(resolve(packageRoot, "README.md"));
  const packageLicense = await readFile(resolve(packageRoot, "LICENSE"), "utf8");

  if (packageLicense !== repositoryLicense) {
    throw new Error(`${manifest.name}: LICENSE differs from the repository license`);
  }

  if (!manifest.files?.includes("LICENSE")) {
    throw new Error(`${manifest.name}: LICENSE is missing from the files allowlist`);
  }

  const targets = new Set([
    ...collectExportTargets(manifest.exports),
    ...[manifest.main, manifest.module, manifest.types].filter(Boolean),
  ]);

  for (const target of targets) {
    const targetPath = resolve(packageRoot, target);
    const targetStat = await stat(targetPath);

    if (!targetStat.isFile()) {
      throw new Error(`${manifest.name}: export is not a file: ${target}`);
    }
  }

  console.log(`[validate] ${manifest.name}@${manifest.version}: ${targets.size} export targets`);
}

const syraxManifest = JSON.parse(
  await readFile(resolve(root, "packages/syrax/package.json"), "utf8"),
);

for (const dependency of ["@syrax_cold/syrax-ui", "@syrax_cold/syrax-tools"]) {
  const range = syraxManifest.dependencies?.[dependency];

  if (range !== `^${syraxManifest.version}` || range.startsWith("workspace:")) {
    throw new Error(`@syrax_cold/syrax: invalid publishable range for ${dependency}`);
  }
}

const uiCss = await readFile(resolve(root, "packages/ui/dist/styles.css"), "utf8");
const toolsCss = await readFile(resolve(root, "packages/tools/dist/styles.css"), "utf8");
const combinedCss = await readFile(resolve(root, "packages/syrax/dist/styles.css"), "utf8");
const expectedCombinedCss = [
  "/* @syrax_cold/syrax-ui */",
  uiCss.trim(),
  "",
  "/* @syrax_cold/syrax-tools */",
  toolsCss.trim(),
  "",
].join("\n");

if (combinedCss !== expectedCombinedCss) {
  throw new Error("@syrax_cold/syrax: combined stylesheet is not an exact composition of UI and Tools outputs");
}

console.log("[validate] Combined CSS contains each dependency output exactly once.");

console.log("[validate] Repository and package MIT licenses match.");

console.log("[validate] Package manifests and export targets are valid.");
