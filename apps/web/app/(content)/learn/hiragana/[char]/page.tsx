import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { DictionaryLinkRail } from "@/components/kana/DictionaryLinkRail";
import { KanaAudioButton } from "@/components/kana/KanaAudioButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { kanaBreadcrumbs } from "@/lib/content";
import { getAllKanaRomaji, getKanaEntry } from "@/lib/kana";
import {
  buildKanaDetailJsonLd,
  buildKanaDetailMetadata,
} from "@/lib/kana/metadata";

interface PageProps {
  params: Promise<{ char: string }>;
}

export async function generateStaticParams() {
  return getAllKanaRomaji("hiragana").map((romaji) => ({ char: romaji }));
}

export async function generateMetadata({ params }: PageProps) {
  const { char } = await params;
  const entry = getKanaEntry("hiragana", char);
  if (!entry) {
    return {};
  }
  return buildKanaDetailMetadata(entry);
}

export default async function HiraganaCharPage({ params }: PageProps) {
  const { char } = await params;
  const entry = getKanaEntry("hiragana", char);
  if (!entry) {
    notFound();
  }

  const dictionaryWords = entry.exampleWords;

  return (
    <article className="pb-24">
      <JsonLd schema={buildKanaDetailJsonLd(entry)} />

      <Breadcrumbs segments={kanaBreadcrumbs(entry)} />

      <div className="border-b border-border pb-8">
        <p className="font-japanese text-jp-48 text-ink" lang="ja">
          {entry.character}
        </p>
        <p className="mt-4 font-sans text-24 text-indigo">{entry.romaji}</p>
      </div>

      {entry.exampleWords.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-18 font-semibold text-ink">
            Example words
          </h2>
          <ul className="mt-4 space-y-3">
            {entry.exampleWords.map((word) => (
              <li
                key={word.word}
                className="font-sans text-16 text-ink"
              >
                <span className="font-japanese text-jp-18" lang="ja">
                  {word.word}
                </span>
                <span className="text-ink-soft">
                  {" "}
                  ({word.reading}) — {word.meaning}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <DictionaryLinkRail
        title="Used in these dictionary words"
        words={dictionaryWords}
      />

      <KanaAudioButton entry={entry} sticky />
    </article>
  );
}
