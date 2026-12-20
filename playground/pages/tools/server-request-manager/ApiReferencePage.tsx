import {
  DocsLayout,
  DocsPage,
  DocsSection,
  DocsCode,
  DocsCallout,
  DocsPagination,
} from "../../../components/documentation";

import PropertiesTable
  from "../../../components/PropertiesTable";

import {
  serverRequestConfigProperties,
  serverRequestOptionsProperties,
  serverRequestNextProperties,
  serverRequestMethods,
  serverRequestResponseProperties,
  serverRequestErrorProperties,
} from "../../../data/server-request-properties";

const exportsExample = `import {
  createServerRequestManager,
  configureServerRequests,
  getServerRequestManager,
  ServerRequestError,
  ServerRequestAuthError,
} from "@syrax_cold/syrax-tools/server";

import type {
  ServerRequestManager,
  ServerRequestConfig,
  ServerRequestOptions,
  ServerRequestResponse,
} from "@syrax_cold/syrax-tools/server";`;

export default function ApiReferencePage() {
  return (
    <DocsLayout pageKey="server-request-api-reference">
      <DocsPage
        title="API Reference"
        breadcrumb="Tools / ServerRequestManager / API Reference"
        description="Complete reference for server request configuration, HTTP methods, options and response types."
      >
        <DocsSection
          id="exports"
          title="Public exports"
        >
          <p>
            ServerRequestManager is exported
            through the server entry point
            of Syrax UI.
          </p>

          <DocsCode
            language="typescript"
            code={exportsExample}
          />
        </DocsSection>

        <DocsSection
          id="configuration"
          title="Configuration"
        >
          <p>
            Configuration options define
            the default behavior of a
            request manager instance.
          </p>

          <PropertiesTable
            title="ServerRequestConfig"
            properties={
              serverRequestConfigProperties
            }
          />
        </DocsSection>

        <DocsSection
          id="request-options"
          title="Request options"
        >
          <p>
            Request options customize
            individual HTTP operations.
          </p>

          <PropertiesTable
            title="ServerRequestOptions"
            properties={
              serverRequestOptionsProperties
            }
          />
        </DocsSection>

        <DocsSection
          id="cache-options"
          title="Next.js cache options"
        >
          <PropertiesTable
            title="ServerRequestNextConfig"
            properties={
              serverRequestNextProperties
            }
          />

          <DocsCallout variant="info">
            <p>
              Cache tags apply only to
              cacheable public GET requests.
            </p>
          </DocsCallout>
        </DocsSection>

        <DocsSection
          id="http-methods"
          title="HTTP methods"
        >
          <PropertiesTable
            title="ServerRequestManager"
            properties={serverRequestMethods}
          />
        </DocsSection>

        <DocsSection
          id="response"
          title="Response"
        >
          <PropertiesTable
            title="ServerRequestResponse"
            properties={
              serverRequestResponseProperties
            }
          />
        </DocsSection>

        <DocsSection
          id="errors"
          title="Errors"
        >
          <p>
            HTTP errors and authentication
            errors are represented by
            dedicated error classes.
          </p>

          <PropertiesTable
            title="ServerRequestError"
            properties={
              serverRequestErrorProperties
            }
          />
        </DocsSection>

        <DocsPagination
          previous={{
            title: "Quick Start",
            href: "#/tools/server-request-manager/quick-start",
          }}
          next={{
            title: "SeverInfinityList",
            href: "#/tools/sever-infinity-list",
          }}
        />
      </DocsPage>
    </DocsLayout>
  );
}
