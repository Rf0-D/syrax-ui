import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const artifacts = resolve(root, "artifacts");
const npm = process.env.npm_execpath
  ? { command: process.execPath, prefix: [process.env.npm_execpath] }
  : { command: process.platform === "win32" ? "npm.cmd" : "npm", prefix: [] };

await rm(artifacts, { recursive: true, force: true });
await mkdir(artifacts, { recursive: true });

for (const workspace of ["@syrax_cold/syrax-ui", "@syrax_cold/syrax-tools", "@syrax_cold/syrax"]) {
  const result = spawnSync(
    npm.command,
    [...npm.prefix, "pack", "--workspace", workspace, "--pack-destination", artifacts],
    { cwd: root, encoding: "utf8", stdio: "inherit" },
  );

  if (result.status !== 0) {
    throw new Error(`npm pack failed for ${workspace}: ${result.error?.message ?? result.status}`);
  }
}

const tarballs = (await readdir(artifacts))
  .filter((filename) => filename.endsWith(".tgz"))
  .sort();

if (tarballs.length !== 3) {
  throw new Error(`Expected 3 tarballs, found ${tarballs.length}`);
}

const checksums = [];

for (const filename of tarballs) {
  const contents = await readFile(resolve(artifacts, filename));
  const digest = createHash("sha256").update(contents).digest("hex");
  checksums.push(`${digest}  ${filename}`);
}

await writeFile(
  resolve(artifacts, "SHA256SUMS.txt"),
  `${checksums.join("\n")}\n`,
  "utf8",
);

console.log(`[pack] Wrote ${tarballs.length} tarballs and SHA256SUMS.txt to ${artifacts}`);
