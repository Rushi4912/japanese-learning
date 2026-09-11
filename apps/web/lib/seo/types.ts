import type { JlptLevel } from "@/components/ui/badge";

export interface ExampleSentence {
  japanese: string;
  reading?: string;
  english: string;
}

/** Dictionary vocabulary entry — romaji slug, Japanese on-page. */
export interface VocabEntry {
  slug: string;
  word: string;
  reading: string;
  meanings: string[];
  partOfSpeech?: string[];
  jlptLevel?: JlptLevel;
  exampleSentence?: ExampleSentence;
  notes?: string;
}

/** Kanji character entry. */
export interface KanjiEntry {
  slug: string;
  character: string;
  meanings: string[];
  /** Primary reading shown in titles and schema alternateName. */
  primaryReading?: string;
  onyomi?: string[];
  kunyomi?: string[];
  strokeCount?: number;
  jlptLevel?: JlptLevel;
  radical?: string;
  exampleWords?: string[];
  /** Ordered stroke descriptions (placeholder until animated SVG). */
  strokeOrder?: string[];
}

/** Grammar point article. */
export interface GrammarPoint {
  slug: string;
  title: string;
  titleReading?: string;
  summary: string;
  jlptLevel?: JlptLevel;
  body?: string;
  publishedAt?: string;
  updatedAt?: string;
  relatedSlugs?: string[];
}

/** Blog post. */
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  image?: string;
  tags?: string[];
}

export interface BreadcrumbSegment {
  name: string;
  path: string;
}

export interface BuildMetadataParams {
  title: string;
  description: string;
  /** Site path, e.g. `/dictionary/arigatou` */
  path: string;
  ogImage?: string;
  noIndex?: boolean;
  ogType?: "website" | "article";
}

export type DefinedTermSource = "vocab" | "kanji";
