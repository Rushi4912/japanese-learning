import type { VocabEntry } from "@/lib/seo/types";

/** Full dictionary row — includes romaji for on-page display and audio paths. */
export interface DictionaryEntry extends VocabEntry {
  romaji: string;
}

export interface DictionaryRelatedKanji {
  character: string;
  slug: string;
  meanings: string[];
}

export interface DictionaryRelatedGrammar {
  slug: string;
  title: string;
}

export interface DictionaryRelatedBlog {
  slug: string;
  title: string;
  description: string;
}

export interface DictionaryRelatedLinks {
  kanji: DictionaryRelatedKanji[];
  grammar: DictionaryRelatedGrammar[];
  blog: DictionaryRelatedBlog[];
}
