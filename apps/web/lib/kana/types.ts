export type KanaScript = "hiragana" | "katakana";

export interface KanaExampleWord {
  word: string;
  reading: string;
  meaning: string;
  dictionarySlug: string;
}

export interface KanaEntry {
  character: string;
  romaji: string;
  script: KanaScript;
  /** Grid row key for pillar page layout. */
  row: string;
  audio: string;
  exampleWords: KanaExampleWord[];
}

export interface KanaDataset {
  hiragana: KanaEntry[];
  katakana: KanaEntry[];
}
