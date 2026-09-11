import kanaData from "@/data/kana.json";

import { ROW_LABELS, ROW_ORDER } from "./catalog";
import type { KanaEntry, KanaScript } from "./types";

export type { KanaEntry, KanaScript, KanaExampleWord, KanaDataset } from "./types";
export { ROW_LABELS, ROW_ORDER };

const dataset = kanaData as { hiragana: KanaEntry[]; katakana: KanaEntry[] };

export function getKanaByScript(script: KanaScript): KanaEntry[] {
  return dataset[script];
}

export function getKanaEntry(
  script: KanaScript,
  romaji: string,
): KanaEntry | undefined {
  return dataset[script].find((entry) => entry.romaji === romaji);
}

export function getAllKanaRomaji(script: KanaScript): string[] {
  return dataset[script].map((entry) => entry.romaji);
}

export function groupKanaByRow(entries: KanaEntry[]): Map<string, KanaEntry[]> {
  const groups = new Map<string, KanaEntry[]>();

  for (const row of ROW_ORDER) {
    groups.set(row, []);
  }

  for (const entry of entries) {
    const list = groups.get(entry.row) ?? [];
    list.push(entry);
    groups.set(entry.row, list);
  }

  return groups;
}

export function getKanaAudioPath(entry: KanaEntry): string {
  return `/audio/kana/${entry.audio}`;
}

export function getKanaDetailPath(script: KanaScript, romaji: string): string {
  return `/learn/${script}/${romaji}`;
}

export function getKanaPillarPath(script: KanaScript): string {
  return `/learn/${script}`;
}
