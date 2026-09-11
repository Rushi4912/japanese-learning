import Link from "next/link";

import type { DictionaryEntry } from "@/lib/dictionary";

interface DictionaryEntryListProps {
  entries: DictionaryEntry[];
  /** Optional heading id for in-page anchors. */
  id?: string;
  title?: string;
}

export function DictionaryEntryList({
  entries,
  id,
  title,
}: DictionaryEntryListProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <section id={id} className="scroll-mt-8">
      {title && (
        <h2 className="font-display text-18 font-semibold text-ink">{title}</h2>
      )}
      <ul className={title ? "mt-4 space-y-2" : "space-y-2"}>
        {entries.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={`/dictionary/${entry.slug}`}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded border border-border bg-sand px-4 py-3 transition-colors hover:border-indigo/30"
            >
              <span>
                <span className="font-japanese text-jp-18 text-ink" lang="ja">
                  {entry.word}
                </span>
                <span className="ml-3 font-sans text-14 text-ink-soft">
                  {entry.reading}
                </span>
              </span>
              <span className="font-sans text-14 text-ink-soft">
                {entry.meanings.join(", ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
