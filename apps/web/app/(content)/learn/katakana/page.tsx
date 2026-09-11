import Link from "next/link";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { KanaGrid } from "@/components/kana/KanaGrid";
import { kanaPillarBreadcrumbs } from "@/lib/content";
import { getKanaByScript } from "@/lib/kana";
import { buildKanaPillarMetadata } from "@/lib/kana/metadata";

export const metadata = buildKanaPillarMetadata("katakana");

export default function KatakanaPillarPage() {
  const entries = getKanaByScript("katakana");

  return (
    <article>
      <Breadcrumbs segments={kanaPillarBreadcrumbs("katakana")} />

      <h1 className="font-display text-32 font-semibold text-ink">Katakana</h1>
      <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
        Used for loanwords and emphasis. Tap any character for readings,
        example words, and audio.
      </p>

      <div className="mt-10">
        <KanaGrid script="katakana" entries={entries} />
      </div>

      <p className="mt-10 font-sans text-14 text-ink-soft">
        Also learn{" "}
        <Link href="/learn/hiragana" className="text-indigo hover:underline">
          hiragana
        </Link>
        .
      </p>
    </article>
  );
}
