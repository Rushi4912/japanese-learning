import Link from "next/link";

import type { KanaExampleWord } from "@/lib/kana";

interface DictionaryLinkRailProps {
  title: string;
  words: KanaExampleWord[];
}

export function DictionaryLinkRail({ title, words }: DictionaryLinkRailProps) {
  if (words.length === 0) {
    return null;
  }

  return (
    <aside className="mt-10 border-t border-border pt-8">
      <h2 className="font-display text-18 font-semibold text-ink">{title}</h2>
      <ul className="mt-4 space-y-3">
        {words.map((word) => (
          <li key={word.dictionarySlug}>
            <Link
              href={`/dictionary/${word.dictionarySlug}`}
              className="block rounded border border-border bg-sand px-4 py-3 transition-colors hover:border-indigo/30"
            >
              <span className="font-japanese text-jp-18 text-ink" lang="ja">
                {word.word}
              </span>
              <span className="mt-1 block font-sans text-14 text-ink-soft">
                {word.reading} — {word.meaning}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
