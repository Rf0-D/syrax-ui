import type { DocsCalloutVariant } from "../../../components/documentation/documentation.types";
import type { ListExampleKey } from "./examples";

export type SeverInfinityListTopic =
  | "overview"
  | "quick-start"
  | "core-concepts"
  | "guides"
  | "examples"
  | "api-reference";

export interface DocumentationTable {
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}

export interface DocumentationCallout {
  variant?: DocsCalloutVariant;
  title?: string;
  body: string;
}

export interface DocumentationSection {
  id: string;
  title: string;
  description?: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  code?: ListExampleKey;
  filename?: string;
  language?: "tsx" | "typescript" | "bash" | "json" | "css" | "text";
  callout?: DocumentationCallout;
  table?: DocumentationTable;
  quickStartLink?: string;
}

export interface DocumentationTopicContent {
  title: string;
  description: string;
  sections: readonly DocumentationSection[];
}

export type DocumentationContent = Record<
  SeverInfinityListTopic,
  DocumentationTopicContent
>;

