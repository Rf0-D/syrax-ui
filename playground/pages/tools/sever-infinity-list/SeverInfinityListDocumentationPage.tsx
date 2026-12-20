import { Fragment } from "react";

import {
  DocsCallout,
  DocsCode,
  DocsLayout,
  DocsPage,
  DocsPagination,
  DocsSection,
} from "../../../components/documentation";

import { routes } from "../../../navigation";
import type { PlaygroundPage } from "../../../navigation";
import { useLanguage } from "../../../i18n";

import en from "./content.en";
import es from "./content.es";
import { listExamples } from "./examples";
import SeverInfinityListDemo from "./SeverInfinityListDemo";

import type {
  DocumentationSection,
  DocumentationTopicContent,
  SeverInfinityListTopic,
} from "./content.types";

const topicPages: Record<
  SeverInfinityListTopic,
  PlaygroundPage
> = {
  overview: "severInfinityList",
  "quick-start": "severInfinityListQuickStart",
  "core-concepts": "severInfinityListCoreConcepts",
  guides: "severInfinityListGuides",
  examples: "severInfinityListExamples",
  "api-reference": "severInfinityListApi",
};

const topicOrder = Object.keys(
  topicPages
) as SeverInfinityListTopic[];

function InlineText({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/g).map(
    (part, index) =>
      part.startsWith("`") &&
      part.endsWith("`") ? (
        <code key={index}>
          {part.slice(1, -1)}
        </code>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      )
  );
}

function DocumentationTable({
  section,
}: {
  section: DocumentationSection;
}) {
  if (!section.table) {
    return null;
  }

  return (
    <div className="docs-data-table-wrapper">
      <table className="docs-data-table">
        <thead>
          <tr>
            {section.table.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {section.table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  <InlineText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SeverInfinityListDocumentationPage({
  topic,
}: {
  topic: SeverInfinityListTopic;
}) {
  const { language } = useLanguage();

  const allContent = language === "es" ? es : en;
  const content = allContent[topic] as
    DocumentationTopicContent;
  const topicIndex = topicOrder.indexOf(topic);
  const previousTopic = topicOrder[topicIndex - 1];
  const nextTopic = topicOrder[topicIndex + 1];

  const breadcrumb = language === "es"
    ? `Herramientas / Servidor / SeverInfinityList / ${content.title}`
    : `Tools / Server / SeverInfinityList / ${content.title}`;

  return (
    <DocsLayout pageKey={`${topic}-${language}`}>
      <DocsPage
        title={content.title}
        description={content.description}
        breadcrumb={breadcrumb}
      >
        {content.sections.map((section) => (
          <Fragment key={section.id}>
            <DocsSection
              id={section.id}
              title={section.title}
              {...(section.description !== undefined
                ? { description: section.description }
                : {})}
            >
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>
                <InlineText text={paragraph} />
              </p>
            ))}

            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>
                    <InlineText text={bullet} />
                  </li>
                ))}
              </ul>
            )}

            <DocumentationTable section={section} />

            {section.code && (
              <DocsCode
                code={listExamples[section.code]}
                {...(section.language !== undefined
                  ? { language: section.language }
                  : {})}
                {...(section.filename !== undefined
                  ? { filename: section.filename }
                  : {})}
              />
            )}

            {section.callout && (
              <DocsCallout
                {...(section.callout.variant !== undefined
                  ? { variant: section.callout.variant }
                  : {})}
                {...(section.callout.title !== undefined
                  ? { title: section.callout.title }
                  : {})}
              >
                <InlineText
                  text={section.callout.body}
                />
              </DocsCallout>
            )}

            {section.quickStartLink && (
              <p>
                <a href={`#${routes.severInfinityListQuickStart}`}>
                  {section.quickStartLink}
                </a>
              </p>
            )}
            </DocsSection>

            {topic === "overview" &&
              section.id === "compatibility" && (
                <SeverInfinityListDemo />
              )}
          </Fragment>
        ))}

        <DocsPagination
          {...(previousTopic
            ? { previous: {
                title: allContent[previousTopic].title,
                href: `#${routes[topicPages[previousTopic]]}`,
              } }
            : {})}
          {...(nextTopic
            ? { next: {
                title: allContent[nextTopic].title,
                href: `#${routes[topicPages[nextTopic]]}`,
              } }
            : {})}
        />

        <p className="docs-source-note">
          {language === "es"
            ? "Referencia verificada contra la implementación actual de @syrax_cold/syrax-tools."
            : "Reference verified against the current @syrax_cold/syrax-tools implementation."}
        </p>
      </DocsPage>
    </DocsLayout>
  );
}

