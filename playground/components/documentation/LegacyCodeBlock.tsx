import HighlightedCode from "./HighlightedCode";

import type {
  DocsCodeLanguage,
} from "./documentation.types";

export default function LegacyCodeBlock({
  code,
  language = "tsx",
}: {
  code: string;
  language?: DocsCodeLanguage;
}) {
  return (
    <pre
      className="code-block"
      data-language={language}
      tabIndex={0}
    >
      <HighlightedCode
        code={code}
        language={language}
      />
    </pre>
  );
}

