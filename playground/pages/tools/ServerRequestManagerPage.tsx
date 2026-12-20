import { useState } from "react";

import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Input,
  Field,
  FieldLabel,
} from "@syrax_cold/syrax-ui";

import Preview from "../../components/Preview";
import PropertiesTable from "../../components/PropertiesTable";
import { HighlightedCode } from "../../components/documentation";

import {
  serverRequestConfigProperties,
  serverRequestOptionsProperties,
  serverRequestNextProperties,
  serverRequestMethods,
  serverRequestResponseProperties,
  serverRequestErrorProperties,
} from "../../data/server-request-properties";

/* ========================================
   Demo types
   ======================================== */

type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE";

const methods: readonly HttpMethod[] = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
];

/* ========================================
   Documentation examples
   ======================================== */

const configurationExample = `import "server-only";

import {
  createServerRequestManager,
} from "@syrax_cold/syrax-tools/server";

export const serverRequests =
  createServerRequestManager({
    baseURL: process.env.BACKEND_URL!,
    defaultCache: false,

    getAccessToken: async () => {
      // Retrieve the current session token.
      return null;
    },
  });`;

const getExample = `const response = await serverRequests.get<User[]>(
  "/users/",
  {
    access: false,
    cache: true,
    next: {
      tags: ["USERS"],
      revalidate: 60,
    },
  }
);

const users = response.data;`;

const postExample = `await serverRequests.post(
  "/publications/",
  {
    title: "Hello Syrax",
    content: "My first publication",
  },
  {
    access: true,
  }
);`;

const updateExample = `await serverRequests.patch(
  "/publications/15/",
  {
    content: "Updated publication",
  },
  {
    access: true,
  }
);`;

const deleteExample = `await serverRequests.delete(
  "/publications/15/",
  {
    access: true,
  }
);`;

const uploadExample = `const formData = new FormData();

formData.append("image", file);

await serverRequests.post(
  "/publications/images/",
  formData,
  {
    access: true,
  }
);`;

const errorExample = `import {
  ServerRequestError,
} from "@syrax_cold/syrax-tools/server";

try {
  await serverRequests.get("/resource/");
} catch (error) {
  if (error instanceof ServerRequestError) {
    console.error(error.code);
    console.error(error.message);
  } else {
    throw error;
  }
}`;

/* ========================================
   Request builder
   ======================================== */

function RequestBuilder() {
  const [method, setMethod] =
    useState<HttpMethod>("GET");

  const [endpoint, setEndpoint] =
    useState("/publications/");

  const [access, setAccess] =
    useState(false);

  const [cache, setCache] =
    useState(true);

  const [tags, setTags] =
    useState("PUBLICATIONS");

  const [body, setBody] =
    useState('{\n  "content": "Hello Syrax"\n}');

  const canCache =
    method === "GET" && !access;

  const effectiveCache =
    canCache && cache
      ? "force-cache"
      : "no-store";

  const cacheTags = tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const hasBody =
    method === "POST" ||
    method === "PUT" ||
    method === "PATCH";

  const configuration = {
    method,

    cache: effectiveCache,

    redirect: "error",

    headers: {
      Accept: "application/json",

      ...(access
        ? {
            Authorization: "Bearer [token]",
          }
        : {}),

      ...(hasBody
        ? {
            "Content-Type": "application/json",
          }
        : {}),
    },

    ...(effectiveCache === "force-cache" &&
    cacheTags.length
      ? {
          next: {
            tags: cacheTags,
          },
        }
      : {}),

    ...(hasBody
      ? {
          body,
        }
      : {}),
  };

  function reset() {
    setMethod("GET");
    setEndpoint("/publications/");
    setAccess(false);
    setCache(true);
    setTags("PUBLICATIONS");
    setBody('{\n  "content": "Hello Syrax"\n}');
  }

  return (
    <div className="docs-request-builder">
      <div className="docs-request-endpoint">
        <select
          aria-label="HTTP method"
          value={method}
          onChange={(event) =>
            setMethod(
              event.target.value as HttpMethod
            )
          }
        >
          {methods.map((value) => (
            <option
              key={value}
              value={value}
            >
              {value}
            </option>
          ))}
        </select>

        <Input
          aria-label="Endpoint"
          value={endpoint}
          onChange={(event) =>
            setEndpoint(event.target.value)
          }
          placeholder="/publications/"
        />
      </div>

      <div className="docs-request-options">
        <label className="docs-request-option">
          <input
            type="checkbox"
            checked={access}
            onChange={(event) =>
              setAccess(event.target.checked)
            }
          />

          <span>
            <strong>Authentication</strong>
            <small>
              Resolve the access token on the server.
            </small>
          </span>
        </label>

        <label className="docs-request-option">
          <input
            type="checkbox"
            checked={canCache && cache}
            disabled={!canCache}
            onChange={(event) =>
              setCache(event.target.checked)
            }
          />

          <span>
            <strong>Cache</strong>
            <small>
              Enable Next.js Data Cache.
            </small>
          </span>
        </label>
      </div>

      {method === "GET" && (
        <Field>
          <FieldLabel htmlFor="request-tags">
            Cache tags
          </FieldLabel>

          <Input
            id="request-tags"
            value={tags}
            disabled={
              effectiveCache === "no-store"
            }
            onChange={(event) =>
              setTags(event.target.value)
            }
            placeholder="PUBLICATIONS, USERS"
          />
        </Field>
      )}

      {hasBody && (
        <Field>
          <FieldLabel htmlFor="request-body">
            Request body
          </FieldLabel>

          <textarea
            id="request-body"
            className="docs-request-textarea"
            rows={5}
            value={body}
            onChange={(event) =>
              setBody(event.target.value)
            }
          />
        </Field>
      )}

      <div className="docs-request-config">
        <span>
          Effective request configuration
        </span>

        <pre className="code-block" tabIndex={0}>
          <HighlightedCode
            code={`fetch(baseURL + ${JSON.stringify(
              endpoint
            )}, ${JSON.stringify(
              configuration,
              null,
              2
            )});`}
            language="javascript"
          />
        </pre>
      </div>

      <div className="docs-request-stats">
        <Card size="sm">
          <CardDescription>
            Effective cache
          </CardDescription>

          <CardTitle>
            {effectiveCache}
          </CardTitle>
        </Card>

        <Card size="sm">
          <CardDescription>
            Environment
          </CardDescription>

          <CardTitle>
            Server
          </CardTitle>
        </Card>
      </div>

      {access && (
        <p className="docs-request-note">
          Authenticated requests always use
          no-store to avoid sharing personalized
          responses.
        </p>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={reset}
      >
        Reset configuration
      </Button>
    </div>
  );
}

/* ========================================
   Code example
   ======================================== */

interface RequestExampleProps {
  title: string;
  description: string;
  code: string;
}

function RequestExample({
  title,
  description,
  code,
}: RequestExampleProps) {
  return (
    <section className="docs-request-example">
      <h2>{title}</h2>

      <p>{description}</p>

      <pre className="code-block" tabIndex={0}>
        <HighlightedCode
          code={code}
          language="typescript"
        />
      </pre>
    </section>
  );
}

/* ========================================
   Page
   ======================================== */

export default function ServerRequestManagerPage() {
  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Tools / ServerRequestManager
        </span>

        <h1>ServerRequestManager</h1>

        <p>
          Native server-side HTTP request management
          with configurable authentication, headers,
          caching and error handling.
        </p>
      </header>

      <Card variant="filled">
        <CardHeader>
          <CardTitle>
            Server-only tool
          </CardTitle>

          <CardDescription>
            Designed for Next.js App Router.
          </CardDescription>
        </CardHeader>

        <CardContent>
          Requests are executed on the server.
          Authentication tokens and private
          configuration must never be exposed
          to Client Components.
        </CardContent>
      </Card>

      <Preview
        title="Request builder"
        description="Explore how request options affect the effective HTTP configuration. No network requests are performed."
        code={getExample}
      >
        <RequestBuilder />
      </Preview>

      <RequestExample
        title="Configuration"
        description="Create a shared server request manager in your application."
        code={configurationExample}
      />

      <RequestExample
        title="GET"
        description="Retrieve resources with optional caching and cache tags."
        code={getExample}
      />

      <RequestExample
        title="POST"
        description="Create resources using a JSON payload."
        code={postExample}
      />

      <RequestExample
        title="PATCH"
        description="Partially update an existing resource."
        code={updateExample}
      />

      <RequestExample
        title="DELETE"
        description="Remove a resource from the backend."
        code={deleteExample}
      />

      <RequestExample
        title="File uploads"
        description="Send native FormData without manually setting multipart boundaries."
        code={uploadExample}
      />

      <RequestExample
        title="Error handling"
        description="Handle HTTP errors using the exported error classes."
        code={errorExample}
      />

      <PropertiesTable
        title="Configuration Properties"
        properties={
          serverRequestConfigProperties
        }
        note="Configure the manager inside a server-only module. Access tokens must be resolved per authenticated request."
      />

      <PropertiesTable
        title="Request Options"
        properties={
          serverRequestOptionsProperties
        }
      />

      <PropertiesTable
        title="Next.js Cache Options"
        properties={
          serverRequestNextProperties
        }
        note="Authenticated requests and mutations always use no-store. Cache tags apply to cacheable public GET requests."
      />

      <PropertiesTable
        title="HTTP Methods"
        properties={serverRequestMethods}
      />

      <PropertiesTable
        title="Response Properties"
        properties={
          serverRequestResponseProperties
        }
      />

      <PropertiesTable
        title="Error Properties"
        properties={
          serverRequestErrorProperties
        }
      />
    </article>
  );
}
