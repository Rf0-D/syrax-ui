import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const artifacts = resolve(root, "artifacts");
const repositoryLicense = await readFile(resolve(root, "LICENSE"), "utf8");
const archives = new Map([
  ["syrax_cold-syrax-ui-0.1.0.tgz", "@syrax_cold/syrax-ui"],
  ["syrax_cold-syrax-tools-0.1.0.tgz", "@syrax_cold/syrax-tools"],
  ["syrax_cold-syrax-0.1.0.tgz", "@syrax_cold/syrax"],
]);

function tar(args) {
  const result = spawnSync("tar", args, { encoding: "utf8" });

  if (result.status !== 0) {
    throw new Error(`tar ${args.join(" ")} failed: ${result.stderr || result.error?.message}`);
  }

  return result.stdout;
}

for (const [archive, expectedName] of archives) {
  const archivePath = resolve(artifacts, archive);
  const archiveStat = await stat(archivePath);
  const entries = tar(["-tzf", archivePath]).split(/\r?\n/u).filter(Boolean);
  const manifest = JSON.parse(tar(["-xOf", archivePath, "package/package.json"]));
  const expectedTargets = [];

  if (manifest.name !== expectedName) {
    throw new Error(`${archive}: expected ${expectedName}, found ${manifest.name}`);
  }

  if (manifest.license !== "MIT") {
    throw new Error(`${archive}: manifest license is not MIT`);
  }

  function collect(value) {
    if (typeof value === "string") {
      expectedTargets.push(`package/${value.replace(/^\.\//u, "")}`);
      return;
    }

    for (const nested of Object.values(value)) collect(nested);
  }

  collect(manifest.exports);
  for (const target of [manifest.main, manifest.module, manifest.types].filter(Boolean)) {
    expectedTargets.push(`package/${target.replace(/^\.\//u, "")}`);
  }

  for (const required of ["package/package.json", "package/README.md", "package/LICENSE", ...expectedTargets]) {
    if (!entries.includes(required)) {
      throw new Error(`${archive}: missing ${required}`);
    }
  }

  if (!entries.some((entry) => entry.endsWith(".d.ts"))) {
    throw new Error(`${archive}: no TypeScript declarations`);
  }

  if (!entries.some((entry) => entry.endsWith(".css"))) {
    throw new Error(`${archive}: no compiled CSS`);
  }

  for (const entry of entries.filter((filename) => /\.(?:css|d\.ts|js|json|md)$/u.test(filename))) {
    const content = tar(["-xOf", archivePath, entry]);

    if (/@c[o]ld\/|@c[o]ld%2f/iu.test(content)) {
      throw new Error(`${archive}: old npm scope remains in ${entry}`);
    }
  }

  const forbidden = entries.find((entry) =>
    /(^|\/)(node_modules|playground|src|\.env)(\/|$)/u.test(entry),
  );

  if (forbidden) {
    throw new Error(`${archive}: forbidden distribution entry ${forbidden}`);
  }

  const packedLicense = tar(["-xOf", archivePath, "package/LICENSE"]);
  if (packedLicense !== repositoryLicense) {
    throw new Error(`${archive}: packed LICENSE differs from the approved MIT license`);
  }

  if (archive === "syrax_cold-syrax-0.1.0.tgz") {
    const implementationFiles = entries.filter((entry) =>
      entry.startsWith("package/dist/") && entry.endsWith(".js"),
    );

    if (implementationFiles.length !== 3 || archiveStat.size > 20_000) {
      throw new Error("Complete package appears to duplicate dependency implementations");
    }
  }

  console.log(`[inspect] ${manifest.name}@${manifest.version}: ${entries.length} files, ${archiveStat.size} bytes`);
}

const checksums = await readFile(resolve(artifacts, "SHA256SUMS.txt"), "utf8");
if (checksums.trim().split(/\r?\n/u).length !== 3) {
  throw new Error("SHA256SUMS.txt does not contain three archives");
}

console.log("[inspect] All export targets, declarations, CSS, metadata, and checksums are present.");
