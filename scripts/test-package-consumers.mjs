import { cp, mkdtemp, readFile, readdir, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const fixtures = resolve(root, "scripts", "fixtures");
const artifacts = resolve(root, "artifacts");
const npm = process.env.npm_execpath
  ? { command: process.execPath, prefix: [process.env.npm_execpath] }
  : { command: process.platform === "win32" ? "npm.cmd" : "npm", prefix: [] };
const temporaryRoot = await mkdtemp(join(tmpdir(), "syrax-release-validation-"));

const tarballs = {
  ui: resolve(artifacts, "syrax_cold-syrax-ui-0.1.0.tgz"),
  tools: resolve(artifacts, "syrax_cold-syrax-tools-0.1.0.tgz"),
  syrax: resolve(artifacts, "syrax_cold-syrax-0.1.0.tgz"),
};

function run(args, cwd) {
  const result = spawnSync(npm.command, [...npm.prefix, ...args], {
    cwd,
    encoding: "utf8",
    stdio: "inherit",
    env: { ...process.env, CI: "1", NEXT_TELEMETRY_DISABLED: "1" },
  });

  if (result.status !== 0) {
    throw new Error(`npm ${args.join(" ")} failed in ${cwd}: ${result.error?.message ?? result.status}`);
  }
}

function runNode(args, cwd = root) {
  const result = spawnSync(process.execPath, args, {
    cwd,
    encoding: "utf8",
    stdio: "inherit",
    env: { ...process.env, CI: "1", NEXT_TELEMETRY_DISABLED: "1" },
  });

  if (result.status !== 0) {
    throw new Error(`node ${args.join(" ")} failed: ${result.error?.message ?? result.status}`);
  }
}

async function assertMissing(path, message) {
  try {
    await stat(path);
    throw new Error(message);
  } catch (error) {
    if (error?.code !== "ENOENT") {
      throw error;
    }
  }
}

async function assertBrowserOutputIsClean(directory) {
  const assets = resolve(directory, "dist", "assets");

  for (const filename of await readdir(assets)) {
    if (!filename.endsWith(".js")) continue;
    const content = await readFile(resolve(assets, filename), "utf8");

    if (content.includes("next/navigation") || content.includes("server-only")) {
      throw new Error(`Browser output includes a server-only reference: ${filename}`);
    }
  }
}

async function prepare(name) {
  const target = resolve(temporaryRoot, name);
  await cp(resolve(fixtures, name), target, { recursive: true });
  return target;
}

try {
  for (const path of Object.values(tarballs)) {
    await stat(path);
  }

  const uiVite = await prepare("ui-vite");
  run(["install", "--no-audit", "--no-fund", tarballs.ui], uiVite);
  run(["run", "build"], uiVite);
  await assertMissing(resolve(uiVite, "node_modules", "@syrax_cold", "syrax-tools"), "UI-only app installed Tools");
  await assertMissing(resolve(uiVite, "node_modules", "next"), "UI-only app installed Next.js");

  const toolsNext = await prepare("tools-next");
  run(["install", "--no-audit", "--no-fund", tarballs.tools], toolsNext);
  run(["run", "build"], toolsNext);
  await assertMissing(resolve(toolsNext, "node_modules", "@syrax_cold", "syrax-ui"), "Tools-only app installed UI");
  runNode([resolve(root, "scripts", "test-browser-integration.mjs"), toolsNext]);

  const completeNext = await prepare("complete-next");
  run(["install", "--no-audit", "--no-fund", tarballs.ui, tarballs.tools, tarballs.syrax], completeNext);
  run(["run", "build"], completeNext);
  run(["ls", "react", "react-dom", "@syrax_cold/syrax", "@syrax_cold/syrax-ui", "@syrax_cold/syrax-tools", "--all"], completeNext);

  const completeVite = await prepare("complete-vite");
  run(["install", "--no-audit", "--no-fund", tarballs.ui, tarballs.tools, tarballs.syrax], completeVite);
  run(["run", "build"], completeVite);
  run(["ls", "react", "react-dom", "@syrax_cold/syrax", "@syrax_cold/syrax-ui", "@syrax_cold/syrax-tools", "--all"], completeVite);
  await assertMissing(resolve(completeVite, "node_modules", "next"), "Complete UI-only Vite app installed optional Next.js");
  await assertBrowserOutputIsClean(completeVite);

  console.log(`[consumers] All external consumers passed. Temporary root: ${temporaryRoot}`);
} catch (error) {
  console.error(`[consumers] Failure. Fixtures were kept at ${temporaryRoot}`);
  throw error;
}
