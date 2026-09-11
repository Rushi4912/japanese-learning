import type { JlptLevel } from "@/components/ui/badge";

export interface SeedExampleSentence {
  japanese: string;
  reading?: string;
  english: string;
}

/** Raw vocab row in data/jlpt-n5-vocab.json (slug assigned at seed time). */
export interface VocabSeedEntry {
  word: string;
  reading: string;
  /** Romaji used to build the URL slug. */
  readingRomaji: string;
  /** Optional explicit slug base before collision resolution. */
  slugBase?: string;
  meanings: string[];
  partOfSpeech?: string[];
  jlptLevel?: JlptLevel;
  exampleSentence?: SeedExampleSentence;
  notes?: string;
}

/** Raw kanji row in data/kanji-n5.json (slug assigned at seed time). */
export interface KanjiSeedEntry {
  character: string;
  meanings: string[];
  primaryReading?: string;
  onyomi?: string[];
  kunyomi?: string[];
  strokeCount?: number;
  jlptLevel?: JlptLevel;
  radical?: string;
  exampleWords?: string[];
  /** Ordered stroke descriptions until animated SVG assets ship. */
  strokeOrder?: string[];
  /** Romaji used to build the URL slug. */
  readingRomaji: string;
  slugBase?: string;
  notes?: string;
}
