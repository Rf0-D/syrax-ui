import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import {
  ServerRequestAuthError,
  ServerRequestError,
  configureServerRequests,
  createServerRequestManager,
  getServerRequestManager,
} from "../dist/server/request.js";
import {
  getServerListData,
} from "../dist/server/sever-infinity-list/server-list-data.js";
import {
  createListKey,
  resolveHasMore,
} from "../dist/server/sever-infinity-list/server-list.utils.js";
import {
  normalizePagination,
} from "../dist/server/adapters/normalize-pagination.js";

const originalFetch = globalThis.fetch;
const originalEnvironmentURL = process.env.SYRAX_SERVER_BASE_URL;

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalEnvironmentURL === undefined) {
    delete process.env.SYRAX_SERVER_BASE_URL;
  } else {
    process.env.SYRAX_SERVER_BASE_URL = originalEnvironmentURL;
  }
});

function jsonResponse(data, init = {}) {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "content-type": "application/json" },
    ...init,
  });
}

function captureFetch(response = () => jsonResponse({ ok: true })) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return typeof response === "function" ? response() : response.clone();
  };
  return calls;
}

test("absolute endpoints work without configuration", async () => {
  const calls = captureFetch();
  const manager = createServerRequestManager();

  const response = await manager.get("https://api.example.test/posts?kind=new", {
    params: { kind: "top", topic: ["react", "next js"] },
  });

  assert.equal(response.ok, true);
  assert.equal(
    calls[0].url,
    "https://api.example.test/posts?kind=top&topic=react&topic=next+js",
  );
  assert.equal(calls[0].init.cache, "no-store");
});

test("relative endpoints preserve explicit host subpaths", async () => {
  const calls = captureFetch();
  const manager = createServerRequestManager();

  await manager.get("/posts/?before=1", {
    host: "https://api.example.test/v2/",
    params: { after: 2 },
  });

  assert.equal(calls[0].url, "https://api.example.test/v2/posts/?before=1&after=2");
});

test("relative endpoints explain every supported resolution mechanism", async () => {
  delete process.env.SYRAX_SERVER_BASE_URL;
  const manager = createServerRequestManager();

  await assert.rejects(
    manager.get("/posts"),
    /Pass a host URL.*configureServerRequests.*SYRAX_SERVER_BASE_URL/s,
  );
});

test("the documented environment convention resolves relative endpoints", async () => {
  process.env.SYRAX_SERVER_BASE_URL = "https://api.example.test/root";
  const calls = captureFetch();

  await createServerRequestManager().get("/posts");

  assert.equal(calls[0].url, "https://api.example.test/root/posts");
});

test("authentication is evaluated for each concurrent request", async () => {
  let token = 0;
  const calls = captureFetch();
  const manager = createServerRequestManager({
    baseURL: "https://api.example.test",
    getAccessToken: async () => `user-${++token}`,
  });

  await Promise.all([
    manager.get("/first", { access: true }),
    manager.get("/second", { access: true }),
  ]);

  assert.deepEqual(
    calls.map(({ init }) => new Headers(init.headers).get("authorization")).sort(),
    ["Bearer user-1", "Bearer user-2"],
  );
  assert.ok(calls.every(({ init }) => init.cache === "no-store"));
});

test("authenticated requests never degrade to public requests", async () => {
  let missing = 0;
  const manager = createServerRequestManager({
    baseURL: "https://api.example.test",
    onMissingAccessToken: () => { missing += 1; },
  });

  await assert.rejects(
    manager.get("/private", { access: true }),
    ServerRequestAuthError,
  );
  assert.equal(missing, 1);
});

test("401 handlers and typed HTTP errors are preserved", async () => {
  let unauthorized = 0;
  globalThis.fetch = async () => jsonResponse(
    { detail: "Expired" },
    { status: 401 },
  );
  const manager = createServerRequestManager({
    baseURL: "https://api.example.test",
    getAccessToken: () => "expired",
    onUnauthorized: () => { unauthorized += 1; },
    getErrorMessage: (data) => data.detail,
  });

  await assert.rejects(
    manager.get("/private", { access: true }),
    (error) => error instanceof ServerRequestError &&
      error.code === 401 && error.message === "Expired",
  );
  assert.equal(unauthorized, 1);
});

test("credentials are blocked for origins outside configured hosts", async () => {
  let fetched = false;
  globalThis.fetch = async () => {
    fetched = true;
    return jsonResponse({});
  };
  const manager = createServerRequestManager({
    baseURL: "https://trusted.example.test",
    getAccessToken: () => "secret",
  });

  await assert.rejects(
    manager.get("https://untrusted.example.test/posts", { access: true }),
    /refused to attach credentials/,
  );
  assert.equal(fetched, false);
});

test("cache, tags, and revalidation produce compatible Next.js options", async () => {
  const calls = captureFetch();
  const manager = createServerRequestManager({ baseURL: "https://api.example.test" });

  await manager.get("/public");
  await manager.get("/tagged", { next: { tags: ["posts"] } });
  await manager.get("/timed", { next: { revalidate: 60 } });
  await manager.get("/uncached", {
    cache: "force-cache",
    next: { tags: ["ignored"], revalidate: 0 },
  });

  assert.equal(calls[0].init.cache, "no-store");
  assert.equal(calls[0].init.next, undefined);
  assert.equal(calls[1].init.cache, "force-cache");
  assert.deepEqual(calls[1].init.next, { tags: ["posts"] });
  assert.equal(calls[2].init.cache, "force-cache");
  assert.deepEqual(calls[2].init.next, { revalidate: 60 });
  assert.equal(calls[3].init.cache, "no-store");
  assert.equal(calls[3].init.next, undefined);
});

test("list fetchers have precedence and receive the configured page parameter", async () => {
  let managerCalled = false;
  const result = await getServerListData({
    endpoint: "/posts",
    filters: { topic: "react" },
    page: 3,
    pageSize: 5,
    pageParam: "page_number",
    requestManager: {
      get: async () => { managerCalled = true; throw new Error("unexpected"); },
    },
    fetcher: async (options) => {
      assert.deepEqual(options.params, { topic: "react", page_number: "3" });
      return { results: [{ id: 3 }], count: 3, hasMore: false };
    },
  });

  assert.equal(managerCalled, false);
  assert.deepEqual(result.results, [{ id: 3 }]);
});

test("an explicit list manager has precedence over local tool configuration", async () => {
  let tokenProviderCalled = false;
  let receivedOptions;
  const response = { results: [{ id: 1 }], count: 1 };
  const manager = {
    get: async (_endpoint, options) => {
      receivedOptions = options;
      return {
        data: response,
        code: 200,
        ok: true,
        headers: new Headers(),
      };
    },
  };

  const result = await getServerListData({
    endpoint: "/posts",
    filters: {},
    page: 2,
    pageSize: 10,
    pageParam: "p",
    access: true,
    requestManager: manager,
    getAccessToken: () => { tokenProviderCalled = true; return "unused"; },
  });

  assert.equal(tokenProviderCalled, false);
  assert.deepEqual(receivedOptions.params, { p: "2", page_size: 10 });
  assert.deepEqual(result, response);
});

test("tool-local authentication works with an absolute endpoint", async () => {
  const calls = captureFetch(() => jsonResponse({ results: [{ id: 1 }], count: 1 }));

  await getServerListData({
    endpoint: "https://api.example.test/posts",
    filters: {},
    page: 1,
    pageSize: 5,
    pageParam: "page",
    access: true,
    getAccessToken: async () => "per-request-token",
  });

  assert.equal(
    new Headers(calls[0].init.headers).get("authorization"),
    "Bearer per-request-token",
  );
  assert.equal(calls[0].init.cache, "no-store");
});

test("list identity isolates filters, endpoints, and reset keys", () => {
  const base = {
    endpoint: "/posts",
    params: { topic: "react", page: "2" },
    pageParam: "page",
    pageSize: 10,
    access: false,
  };

  const first = createListKey(base);
  assert.equal(first, createListKey({ ...base, params: { topic: "react", page: "9" } }));
  assert.notEqual(first, createListKey({ ...base, params: { topic: "next" } }));
  assert.notEqual(first, createListKey({ ...base, endpoint: "/articles" }));
  assert.notEqual(first, createListKey({ ...base, resetKey: "refresh-2" }));
  assert.equal(resolveHasMore({ results: [], count: 100 }, 1, 10), false);
});

test("pagination normalization supports Syrax, Django, and count/results", () => {
  assert.deepEqual(
    normalizePagination({ results: [1], count: 3, hasMore: true }),
    { results: [1], count: 3, hasMore: true },
  );
  assert.deepEqual(
    normalizePagination({ results: [1], count: 3, next: null, previous: null }),
    { results: [1], count: 3, hasMore: false },
  );
  assert.deepEqual(
    normalizePagination({ results: [1], count: 3 }),
    { results: [1], count: 3 },
  );
  assert.throws(
    () => normalizePagination({ data: [1], count: 3 }),
    /results array/,
  );
});

test("shared configuration is optional and remains supported", async () => {
  const calls = captureFetch();
  const configured = configureServerRequests({
    baseURL: "https://shared.example.test/api",
  });

  assert.equal(getServerRequestManager(), configured);
  await getServerRequestManager().get("/posts");
  assert.equal(calls[0].url, "https://shared.example.test/api/posts");
});
