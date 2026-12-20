import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:net";
import { cp, mkdtemp, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const root = resolve(scriptDirectory, "..");
const npm = process.env.npm_execpath
  ? { command: process.execPath, prefix: [process.env.npm_execpath] }
  : { command: process.platform === "win32" ? "npm.cmd" : "npm", prefix: [] };

const delay = (milliseconds) => new Promise((resolveDelay) => setTimeout(resolveDelay, milliseconds));

function runNpm(args, cwd) {
  const result = spawnSync(npm.command, [...npm.prefix, ...args], {
    cwd,
    encoding: "utf8",
    stdio: "inherit",
    env: { ...process.env, CI: "1", NEXT_TELEMETRY_DISABLED: "1" },
  });

  if (result.status !== 0) {
    throw new Error(`npm ${args.join(" ")} failed in ${cwd}`);
  }
}

async function availablePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close();
        reject(new Error("Unable to allocate a localhost port."));
        return;
      }

      const { port } = address;
      server.close((error) => error ? reject(error) : resolvePort(port));
    });
  });
}

async function fileExists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.EDGE_PATH,
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (await fileExists(candidate)) return candidate;
  }

  throw new Error("No supported Chrome or Edge executable was found. Set CHROME_PATH or EDGE_PATH.");
}

async function waitForHttp(url, timeout = 15_000) {
  const deadline = Date.now() + timeout;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await delay(100);
  }

  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(url) {
    this.socket = new WebSocket(url);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
    this.ready = new Promise((resolveReady, rejectReady) => {
      this.socket.addEventListener("open", resolveReady, { once: true });
      this.socket.addEventListener("error", rejectReady, { once: true });
    });

    this.socket.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data));

      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(message.error.message));
        else pending.resolve(message.result);
        return;
      }

      for (const listener of this.listeners.get(message.method) ?? []) {
        listener(message.params);
      }
    });
  }

  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    const response = new Promise((resolveResponse, rejectResponse) => {
      this.pending.set(id, { resolve: resolveResponse, reject: rejectResponse });
    });
    this.socket.send(JSON.stringify({ id, method, params }));
    return response;
  }

  on(method, listener) {
    const listeners = this.listeners.get(method) ?? [];
    listeners.push(listener);
    this.listeners.set(method, listeners);
  }

  async evaluate(expression) {
    const response = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });

    if (response.exceptionDetails) {
      throw new Error(response.exceptionDetails.exception?.description ?? response.exceptionDetails.text);
    }

    return response.result.value;
  }

  close() {
    this.socket.close();
  }
}

async function waitForEvaluation(client, expression, description, timeout = 15_000) {
  const deadline = Date.now() + timeout;

  while (Date.now() < deadline) {
    if (await client.evaluate(expression)) return;
    await delay(100);
  }

  const diagnostic = await client.evaluate(`({
    href: location.href,
    readyState: document.readyState,
    page: document.querySelector('.syrax-tools-list[data-page]')?.dataset.page,
    loadedCount: document.querySelector('.syrax-tools-list[data-page]')?.dataset.loadedCount,
    button: document.querySelector('.syrax-tools-action')?.textContent,
    body: document.body?.innerText,
  })`);
  throw new Error(`Timed out waiting for ${description}: ${JSON.stringify(diagnostic)}`);
}

async function navigate(client, url) {
  await client.send("Page.navigate", { url });
  await waitForEvaluation(
    client,
    `location.href.startsWith(${JSON.stringify(url)}) && document.readyState === "complete"`,
    `navigation to ${url}`,
  );
}

async function prepareStandaloneConsumer() {
  const temporaryRoot = await mkdtemp(join(tmpdir(), "syrax-browser-consumer-"));
  const consumer = resolve(temporaryRoot, "tools-next");
  const tarball = resolve(root, "artifacts", "syrax_cold-syrax-tools-0.2.0.tgz");

  await cp(resolve(root, "scripts", "fixtures", "tools-next"), consumer, { recursive: true });
  runNpm(["install", "--no-audit", "--no-fund", tarball], consumer);
  runNpm(["run", "build"], consumer);

  return consumer;
}

const suppliedConsumer = process.argv[2];
const consumerDirectory = suppliedConsumer
  ? resolve(suppliedConsumer)
  : await prepareStandaloneConsumer();
const browserExecutable = await findBrowser();
const serverPort = await availablePort();
const debuggingPort = await availablePort();
const browserProfile = await mkdtemp(join(tmpdir(), "syrax-browser-profile-"));
const nextBinary = resolve(consumerDirectory, "node_modules", "next", "dist", "bin", "next");
const baseUrl = `http://127.0.0.1:${serverPort}`;

let serverProcess;
let browserProcess;
let client;

try {
  serverProcess = spawn(process.execPath, [nextBinary, "start", "-p", String(serverPort)], {
    cwd: consumerDirectory,
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: "1",
      SYRAX_TEST_BASE_URL: baseUrl,
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  await waitForHttp(`${baseUrl}/manual`);

  browserProcess = spawn(browserExecutable, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${debuggingPort}`,
    `--user-data-dir=${browserProfile}`,
    "about:blank",
  ], { stdio: "ignore" });

  await waitForHttp(`http://127.0.0.1:${debuggingPort}/json/version`);
  const targets = await fetch(`http://127.0.0.1:${debuggingPort}/json/list`).then((response) => response.json());
  const pageTarget = targets.find((target) => target.type === "page");

  if (!pageTarget?.webSocketDebuggerUrl) {
    throw new Error("Headless browser did not expose a page debugging target.");
  }

  client = new CdpClient(pageTarget.webSocketDebuggerUrl);
  const browserErrors = [];

  client.on("Runtime.exceptionThrown", ({ exceptionDetails }) => {
    browserErrors.push(exceptionDetails.exception?.description ?? exceptionDetails.text);
  });
  client.on("Runtime.consoleAPICalled", ({ type, args }) => {
    if (type === "error") {
      browserErrors.push(args.map((argument) => argument.value ?? argument.description).join(" "));
    }
  });

  await client.send("Page.enable");
  await client.send("Runtime.enable");

  await navigate(client, `${baseUrl}/zero`);
  await waitForEvaluation(
    client,
    `Boolean(document.querySelector('[data-testid="zero-item-1"]') && document.querySelector('[data-testid="zero-item-2"]'))`,
    "zero-config absolute endpoint",
  );
  console.log("[browser] Zero-config absolute endpoint with tags and revalidation passed.");

  await navigate(client, `${baseUrl}/auth`);
  await waitForEvaluation(
    client,
    `Boolean(document.querySelector('[data-testid="auth-item-1"]') && document.querySelector('[data-testid="auth-item-3"]'))`,
    "tool-local authenticated endpoint",
  );
  console.log("[browser] Tool-local authentication passed.");

  await navigate(client, `${baseUrl}/manual`);
  await waitForEvaluation(
    client,
    `document.querySelector('.syrax-tools-list[data-page]')?.dataset.page === '1' && document.querySelector('.syrax-tools-action')?.textContent.includes('Load more')`,
    "manual page 1 hydration",
  );
  await delay(300);

  await client.evaluate(`document.querySelector('.syrax-tools-action').click()`);
  await waitForEvaluation(
    client,
    `Boolean(document.querySelector('.syrax-tools-list[data-page]')?.dataset.page === '2' && document.querySelector('.syrax-tools-list[data-page]')?.dataset.loadedCount === '4' && document.querySelector('[data-testid="manual-item-1"]') && document.querySelector('[data-testid="manual-item-4"]'))`,
    "manual page 2 accumulation",
  );
  console.log("[browser] Manual pagination and page accumulation passed.");

  await client.evaluate(`document.querySelector('.syrax-tools-action').click()`);
  await waitForEvaluation(
    client,
    `document.querySelector('.syrax-tools-list[data-page]')?.dataset.page === '3' && document.querySelector('.syrax-tools-list[data-page]')?.dataset.loadedCount === '5' && document.querySelector('[data-testid="manual-item-5"]') && document.querySelector('[data-testid="manual-end"]') && !document.querySelector('.syrax-tools-action')`,
    "manual end-of-list state",
  );
  console.log("[browser] End-of-list behavior passed.");

  await navigate(client, `${baseUrl}/manual?page=2`);
  await waitForEvaluation(
    client,
    `document.querySelector('.syrax-tools-list[data-page]')?.dataset.page === '2'`,
    "direct page 2 navigation",
  );
  await client.send("Page.reload", { ignoreCache: true });
  await waitForEvaluation(
    client,
    `location.pathname === '/manual' && location.search === '' && document.querySelector('.syrax-tools-list[data-page]')?.dataset.page === '1' && document.querySelector('.syrax-tools-list[data-page]')?.dataset.loadedCount === '2'`,
    "reload reset to page 1",
  );
  console.log("[browser] Reload reset behavior passed.");

  await navigate(client, `${baseUrl}/auto`);
  await waitForEvaluation(
    client,
    `Boolean(document.querySelector('.syrax-tools-list[data-page]')?.dataset.page === '3' && document.querySelector('.syrax-tools-list[data-page]')?.dataset.loadedCount === '5' && document.querySelector('[data-testid="automatic-item-1"]') && document.querySelector('[data-testid="automatic-item-5"]') && document.querySelector('[data-testid="automatic-end"]'))`,
    "IntersectionObserver accumulation and end state",
    20_000,
  );
  console.log("[browser] IntersectionObserver pagination passed.");

  const hydrationErrors = browserErrors.filter((message) =>
    /hydration|hydrating|uncaught|error/i.test(message),
  );

  if (hydrationErrors.length) {
    throw new Error(`Browser console/runtime errors:\n${hydrationErrors.join("\n")}`);
  }

  console.log("[browser] No hydration or runtime errors were reported.");
} finally {
  client?.close();
  browserProcess?.kill();
  serverProcess?.kill();
  await delay(300);

  const profileName = basename(browserProfile);
  if (profileName.startsWith("syrax-browser-profile-")) {
    await rm(browserProfile, { recursive: true, force: true }).catch(() => {});
  }
}
