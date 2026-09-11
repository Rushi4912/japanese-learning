import Link from "next/link";

import type { KanjiEntry } from "@/lib/seo/types";

interface KanjiEntryListProps {
  entries: KanjiEntry[];
  id?: string;
  title?: string;
}

export function KanjiEntryList({ entries, id, title }: KanjiEntryListProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <section id={id} className="scroll-mt-8">
      {title && (
        <h2 className="font-display text-18 font-semibold text-ink">{title}</h2>
      )}
      <ul className={title ? "mt-4 flex flex-wrap gap-2" : "flex flex-wrap gap-2"}>
        {entries.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={`/kanji/${entry.slug}`}
              className="inline-flex flex-col items-center rounded border border-border bg-sand px-4 py-3 transition-colors hover:border-indigo/30"
            >
              <span className="font-japanese text-jp-32 text-ink" lang="ja">
                {entry.character}
              </span>
              <span className="mt-1 font-sans text-14 text-ink-soft">
                {entry.meanings[0]}
              </span>
              {entry.strokeCount !== undefined && (
                <span className="mt-0.5 font-sans text-14 text-ink-soft">
                  {entry.strokeCount} strokes
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
