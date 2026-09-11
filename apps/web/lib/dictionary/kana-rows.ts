export interface KanaRow {
  id: string;
  label: string;
  initials: string;
}

/** Gojūon rows for browsing vocabulary by first kana of the reading. */
export const KANA_ROWS: KanaRow[] = [
  { id: "a", label: "あ行", initials: "あいうえおぁぃぅぇぉ" },
  { id: "ka", label: "か行", initials: "かきくけこがぎぐげごゕゖ" },
  { id: "sa", label: "さ行", initials: "さしすせそざじずぜぞ" },
  { id: "ta", label: "た行", initials: "たちつてとだぢづでど" },
  { id: "na", label: "な行", initials: "なにぬねの" },
  { id: "ha", label: "は行", initials: "はひふへほばびぶべぼぱぴぷぺぽ" },
  { id: "ma", label: "ま行", initials: "まみむめも" },
  { id: "ya", label: "や行", initials: "やゆよゃゅょ" },
  { id: "ra", label: "ら行", initials: "らりるれろ" },
  { id: "wa", label: "わ行", initials: "わをんゎ" },
];

const OTHER_ROW: KanaRow = { id: "other", label: "その他", initials: "" };

export function getKanaRowForReading(reading: string): KanaRow {
  const first = reading.charAt(0);
  if (!first) {
    return OTHER_ROW;
  }

  for (const row of KANA_ROWS) {
    if (row.initials.includes(first)) {
      return row;
    }
  }

  return OTHER_ROW;
}

export function groupByKanaRow<T extends { reading: string }>(
  entries: T[],
): Map<string, T[]> {
  const groups = new Map<string, T[]>();

  for (const row of KANA_ROWS) {
    groups.set(row.id, []);
  }
  groups.set(OTHER_ROW.id, []);

  for (const entry of entries) {
    const row = getKanaRowForReading(entry.reading);
    const list = groups.get(row.id) ?? [];
    list.push(entry);
    groups.set(row.id, list);
  }

  for (const [id, list] of groups) {
    groups.set(
      id,
      [...list].sort((a, b) => a.reading.localeCompare(b.reading, "ja")),
    );
  }

  return groups;
}
