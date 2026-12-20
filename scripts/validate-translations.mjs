import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const localeRoot = resolve(import.meta.dirname, "../playground/i18n/locales");

async function keys(filename) {
  const source = await readFile(resolve(localeRoot, filename), "utf8");
  return new Set(
    [...source.matchAll(/^\s*"([^"]+)"\s*:/gmu)].map((match) => match[1]),
  );
}

const english = await keys("en.ts");
const spanish = await keys("es.ts");
const missingInSpanish = [...english].filter((key) => !spanish.has(key));
const missingInEnglish = [...spanish].filter((key) => !english.has(key));

if (missingInSpanish.length || missingInEnglish.length) {
  throw new Error(
    `Translation mismatch. Missing in es: ${missingInSpanish.join(", ") || "none"}; missing in en: ${missingInEnglish.join(", ") || "none"}`,
  );
}

console.log(`[translations] English and Spanish contain the same ${english.size} message keys.`);
