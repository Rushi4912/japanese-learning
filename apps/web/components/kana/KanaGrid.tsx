import Link from "next/link";

import {
  ROW_LABELS,
  ROW_ORDER,
  getKanaDetailPath,
  groupKanaByRow,
  type KanaEntry,
  type KanaScript,
} from "@/lib/kana";

interface KanaGridProps {
  script: KanaScript;
  entries: KanaEntry[];
}

export function KanaGrid({ script, entries }: KanaGridProps) {
  const grouped = groupKanaByRow(entries);

  return (
    <div className="space-y-10">
      {ROW_ORDER.map((rowKey) => {
        const rowEntries = grouped.get(rowKey) ?? [];
        if (rowEntries.length === 0) {
          return null;
        }

        return (
          <section key={rowKey}>
            <h2 className="mb-4 font-sans text-14 font-medium text-ink-soft">
              {ROW_LABELS[rowKey]}
            </h2>
            <ul
              className="grid grid-cols-5 gap-px border border-border bg-border sm:grid-cols-5"
              style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}
            >
              {rowEntries.map((entry) => (
                <li key={entry.romaji} className="bg-paper">
                  <Link
                    href={getKanaDetailPath(script, entry.romaji)}
                    className="flex aspect-square flex-col items-center justify-center transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo"
                  >
                    <span className="font-japanese text-jp-32 text-ink" lang="ja">
                      {entry.character}
                    </span>
                    <span className="mt-1 font-sans text-14 text-ink-soft">
                      {entry.romaji}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
