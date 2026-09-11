import Link from "next/link";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { KanaGrid } from "@/components/kana/KanaGrid";
import { kanaPillarBreadcrumbs } from "@/lib/content";
import { getKanaByScript } from "@/lib/kana";
import { buildKanaPillarMetadata } from "@/lib/kana/metadata";

export const metadata = buildKanaPillarMetadata("hiragana");

export default function HiraganaPillarPage() {
  const entries = getKanaByScript("hiragana");

  return (
    <article>
      <Breadcrumbs segments={kanaPillarBreadcrumbs("hiragana")} />

      <h1 className="font-display text-32 font-semibold text-ink">Hiragana</h1>
      <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
        The basic Japanese syllabary. Tap any character for readings, example
        words, and audio.
      </p>

      <div className="mt-10">
        <KanaGrid script="hiragana" entries={entries} />
      </div>

      <p className="mt-10 font-sans text-14 text-ink-soft">
        Also learn{" "}
        <Link href="/learn/katakana" className="text-indigo hover:underline">
          katakana
        </Link>
        .
      </p>
    </article>
  );
}
