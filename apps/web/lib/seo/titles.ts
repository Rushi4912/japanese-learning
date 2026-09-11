import { SITE_NAME } from "./constants";
import type { BlogPost, GrammarPoint, KanjiEntry, VocabEntry } from "./types";

export function buildVocabTitle(
  entry: Pick<VocabEntry, "word" | "reading">,
): string {
  return `${entry.word} (${entry.reading}) — Meaning, Example & Usage | ${SITE_NAME}`;
}

export function buildKanjiTitle(
  entry: Pick<KanjiEntry, "character" | "primaryReading">,
): string {
  if (entry.primaryReading) {
    return `${entry.character} (${entry.primaryReading}) — Meanings, Readings & Stroke Order | ${SITE_NAME}`;
  }
  return `${entry.character} — Meanings, Readings & Stroke Order | ${SITE_NAME}`;
}

export function buildGrammarTitle(entry: Pick<GrammarPoint, "title">): string {
  return `${entry.title} — Japanese Grammar Explained | ${SITE_NAME}`;
}

export function buildBlogTitle(entry: Pick<BlogPost, "title">): string {
  return `${entry.title} | ${SITE_NAME}`;
}

export function buildVocabDescription(entry: VocabEntry): string {
  if (entry.meanings.length === 0) {
    return `Japanese word: ${entry.word} (${entry.reading}).`;
  }

  const meaning = entry.meanings.join("; ");
  if (entry.exampleSentence?.english) {
    return `${meaning}. Example: ${entry.exampleSentence.english}`;
  }
  return meaning;
}

export function buildKanjiDescription(entry: KanjiEntry): string {
  if (entry.meanings.length === 0) {
    return `Japanese kanji: ${entry.character}.`;
  }

  const parts: string[] = [`${entry.character} means ${entry.meanings.join("; ")}.`];

  if (entry.primaryReading) {
    parts.push(`Reading: ${entry.primaryReading}.`);
  }
  if (entry.strokeCount !== undefined) {
    parts.push(`${entry.strokeCount} strokes.`);
  }

  return parts.join(" ");
}
