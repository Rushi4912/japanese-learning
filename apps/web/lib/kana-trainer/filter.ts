import { getKanaByScript, ROW_ORDER, type KanaEntry, type KanaScript } from "@/lib/kana";

import type { TrainerConfig, TrainerScope } from "./types";

/** Rows with dakuten or handakuten marks. */
export const DAKUTEN_ROWS = ["g", "z", "d", "b", "p"] as const;

export function isDakutenRow(row: string): boolean {
  return (DAKUTEN_ROWS as readonly string[]).includes(row);
}

export function getSelectableRows(): string[] {
  return [...ROW_ORDER];
}

function filterByScope(
  entries: KanaEntry[],
  scope: TrainerScope,
  selectedRows: string[],
): KanaEntry[] {
  if (scope === "all") {
    return entries;
  }
  if (scope === "dakuten") {
    return entries.filter((entry) => isDakutenRow(entry.row));
  }
  if (scope === "rows" && selectedRows.length > 0) {
    return entries.filter((entry) => selectedRows.includes(entry.row));
  }
  return entries;
}

export function buildTrainerPool(config: TrainerConfig): KanaEntry[] {
  const scripts: KanaScript[] =
    config.script === "both" ? ["hiragana", "katakana"] : [config.script];

  const pool = scripts.flatMap((script) => getKanaByScript(script));
  return filterByScope(pool, config.scope, config.selectedRows);
}
