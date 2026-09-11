import type { Metadata } from "next";
import Link from "next/link";

import { KanjiEntryList } from "@/components/kanji/KanjiEntryList";
import { JLPT_LEVELS } from "@/components/ui/badge";
import { Divider } from "@/components/ui/divider";
import {
  getAllKanjiAsync,
  groupKanjiByStrokeCount,
} from "@/lib/kanji";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Kanji — Browse by JLPT Level and Stroke Count",
  description:
    "Browse Japanese kanji by JLPT level and stroke count. Each entry includes readings, meanings, stroke order, and dictionary links.",
  path: "/kanji",
});

export default async function KanjiIndexPage() {
  const kanji = await getAllKanjiAsync();
  const byStroke = groupKanjiByStrokeCount(kanji);

  const strokeCounts = [...byStroke.keys()]
    .filter((count) => count > 0)
    .sort((a, b) => a - b);

  const levelCounts = JLPT_LEVELS.map((level) => ({
    level,
    count: kanji.filter((entry) => entry.jlptLevel === level).length,
  }));

  return (
    <div>
      <header>
        <h1 className="font-display text-32 font-semibold text-ink">Kanji</h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          Browse kanji by JLPT level and stroke count. Every link below is a
          real page — no JavaScript required for crawlers to reach each entry.
        </p>
      </header>

      <nav className="mt-8" aria-label="Browse by JLPT level">
        <h2 className="font-display text-18 font-semibold text-ink">
          Browse by JLPT level
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {levelCounts.map(({ level, count }) => (
            <li key={level}>
              <Link
                href={`/kanji/jlpt/${level.toLowerCase()}`}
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

      <nav aria-label="Jump to stroke count">
        <h2 className="font-display text-18 font-semibold text-ink">
          Browse by stroke count
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {strokeCounts.map((count) => {
            const entries = byStroke.get(count) ?? [];
            return (
              <li key={count}>
                <a
                  href={`#strokes-${count}`}
                  className="inline-flex items-center gap-2 rounded border border-border bg-sand px-3 py-1.5 font-sans text-14 text-indigo transition-colors hover:border-indigo/30"
                >
                  {count} stroke{count === 1 ? "" : "s"}
                  <span className="text-ink-soft">({entries.length})</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-10 space-y-12">
        {strokeCounts.map((count) => {
          const entries = byStroke.get(count) ?? [];
          return (
            <KanjiEntryList
              key={count}
              id={`strokes-${count}`}
              title={`${count} stroke${count === 1 ? "" : "s"}`}
              entries={entries}
            />
          );
        })}
      </div>
    </div>
  );
}
