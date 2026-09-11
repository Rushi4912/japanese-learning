import type { Metadata } from "next";
import Link from "next/link";

import { DictionaryEntryList } from "@/components/dictionary/DictionaryEntryList";
import { JLPT_LEVELS } from "@/components/ui/badge";
import { Divider } from "@/components/ui/divider";
import {
  getAllVocab,
  groupByKanaRow,
  KANA_ROWS,
} from "@/lib/dictionary";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Japanese Dictionary — N5 Vocabulary Index",
  description:
    "Browse Japanese vocabulary by JLPT level and kana row. Every entry links to readings, meanings, and example sentences.",
  path: "/dictionary",
});

export default async function DictionaryIndexPage() {
  const vocab = await getAllVocab();
  const byKanaRow = groupByKanaRow(vocab);

  const levelCounts = JLPT_LEVELS.map((level) => ({
    level,
    count: vocab.filter((entry) => entry.jlptLevel === level).length,
  }));

  return (
    <div>
      <header>
        <h1 className="font-display text-32 font-semibold text-ink">
          Dictionary
        </h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          Look up Japanese words with readings, meanings, and example sentences.
          Browse by JLPT level or kana row — every link below is a real page
          crawlers can follow without JavaScript.
        </p>
      </header>

      <nav className="mt-8" aria-label="Browse dictionary">
        <h2 className="font-display text-18 font-semibold text-ink">
          Browse by JLPT level
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {levelCounts.map(({ level, count }) => (
            <li key={level}>
              <Link
                href={`/dictionary/jlpt/${level.toLowerCase()}`}
                className="inline-flex items-center gap-2 rounded border border-border bg-sand px-4 py-2 font-sans text-14 text-ink transition-colors hover:border-indigo/30"
              >
                {level}
                {count > 0 && (
                  <span className="text-ink-soft">({count})</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Divider className="my-10" />

      <nav aria-label="Jump to kana row">
        <h2 className="font-display text-18 font-semibold text-ink">
          Browse by kana row
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {KANA_ROWS.map((row) => {
            const count = byKanaRow.get(row.id)?.length ?? 0;
            if (count === 0) {
              return null;
            }
            return (
              <li key={row.id}>
                <a
                  href={`#row-${row.id}`}
                  className="inline-flex items-center gap-2 rounded border border-border bg-sand px-3 py-1.5 font-sans text-14 text-indigo transition-colors hover:border-indigo/30"
                >
                  {row.label}
                  <span className="text-ink-soft">({count})</span>
                </a>
              </li>
            );
          })}
          {(byKanaRow.get("other")?.length ?? 0) > 0 && (
            <li>
              <a
                href="#row-other"
                className="inline-flex items-center gap-2 rounded border border-border bg-sand px-3 py-1.5 font-sans text-14 text-indigo transition-colors hover:border-indigo/30"
              >
                その他
                <span className="text-ink-soft">
                  ({byKanaRow.get("other")?.length ?? 0})
                </span>
              </a>
            </li>
          )}
        </ul>
      </nav>

      <div className="mt-10 space-y-12">
        {KANA_ROWS.map((row) => {
          const entries = byKanaRow.get(row.id) ?? [];
          if (entries.length === 0) {
            return null;
          }
          return (
            <DictionaryEntryList
              key={row.id}
              id={`row-${row.id}`}
              title={row.label}
              entries={entries}
            />
          );
        })}
        {(byKanaRow.get("other")?.length ?? 0) > 0 && (
          <DictionaryEntryList
            id="row-other"
            title="その他"
            entries={byKanaRow.get("other") ?? []}
          />
        )}
      </div>
    </div>
  );
}
