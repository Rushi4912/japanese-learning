import { kanaBreadcrumbs } from "@/lib/content/breadcrumbs";
import {
  buildBreadcrumbSchema,
  buildDefinedTermSchema,
  buildMetadata,
} from "@/lib/seo";

import type { KanaEntry, KanaScript } from "./types";

const SCRIPT_LABEL: Record<KanaScript, string> = {
  hiragana: "Hiragana",
  katakana: "Katakana",
};

export function buildKanaPillarMetadata(script: KanaScript) {
  const label = SCRIPT_LABEL[script];
  return buildMetadata({
    title: `${label} Chart — Full Gojūon Table | Sakura Sensei`,
    description: `Learn all ${label.toLowerCase()} characters with readings, example words, and audio. Complete gojūon including dakuten and combinations.`,
    path: `/learn/${script}`,
  });
}

export function buildKanaDetailMetadata(entry: KanaEntry) {
  const label = SCRIPT_LABEL[entry.script];
  const title = `${entry.character} (${entry.romaji}) — ${label} Reading & Examples | Sakura Sensei`;
  const meaningHint = entry.exampleWords[0]?.meaning;
  const description = meaningHint
    ? `${label} ${entry.character}, pronounced ${entry.romaji}. Example: ${entry.exampleWords[0].word} (${meaningHint}).`
    : `${label} ${entry.character}, pronounced ${entry.romaji}.`;

  return buildMetadata({
    title,
    description,
    path: `/learn/${entry.script}/${entry.romaji}`,
    ogType: "article",
  });
}

export function buildKanaDetailJsonLd(entry: KanaEntry) {
  const definedTerm = buildDefinedTermSchema(
    {
      slug: entry.romaji,
      word: entry.character,
      reading: entry.romaji,
      meanings: entry.exampleWords.map((w) => w.meaning),
      exampleSentence: entry.exampleWords[0]
        ? {
            japanese: entry.exampleWords[0].word,
            reading: entry.exampleWords[0].reading,
            english: entry.exampleWords[0].meaning,
          }
        : undefined,
    },
    "vocab",
  );

  const breadcrumbs = buildBreadcrumbSchema(kanaBreadcrumbs(entry));

  return [definedTerm, breadcrumbs];
}
