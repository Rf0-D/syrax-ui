import { useMemo } from "react";

import Prism from "prismjs";

import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-json";
import "prismjs/components/prism-bash";

import type {
  DocsCodeLanguage,
} from "./documentation.types";

interface HighlightedCodeProps {
  code: string;
  language?: DocsCodeLanguage | string;
}

const prismLanguage: Record<
  Exclude<DocsCodeLanguage, "text">,
  string
> = {
  typescript: "typescript",
  tsx: "tsx",
  javascript: "javascript",
  jsx: "jsx",
  css: "css",
  html: "markup",
  json: "json",
  bash: "bash",
};

export default function HighlightedCode({
  code,
  language = "text",
}: HighlightedCodeProps) {
  const highlighted = useMemo(() => {
    if (language === "text") {
      return null;
    }

    const grammarName = prismLanguage[
      language as Exclude<DocsCodeLanguage, "text">
    ];

    if (!grammarName) {
      return null;
    }

    const grammar = Prism.languages[grammarName];

    if (!grammar) {
      return null;
    }

    // Prism escapes source text before adding its own
    // span markup. No documentation code is executed.
    return Prism.highlight(
      code,
      grammar,
      grammarName
    );
  }, [code, language]);

  const grammarName = language === "text"
    ? undefined
    : prismLanguage[
        language as Exclude<DocsCodeLanguage, "text">
      ];

  const className = grammarName
    ? `language-${grammarName}`
    : "language-text";

  if (highlighted === null) {
    return (
      <code className={className}>
        {code}
      </code>
    );
  }

  return (
    <code
      className={className}
      // The string is generated exclusively by Prism
      // from escaped source and a bundled grammar.
      dangerouslySetInnerHTML={{
        __html: highlighted,
      }}
    />
  );
}

