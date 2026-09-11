import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { RelatedRail } from "@/components/content/RelatedRail";
import { DictionaryQuickActions } from "@/components/dictionary/DictionaryQuickActions";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import {
  dictionaryBreadcrumbs,
  getRelatedForVocab,
} from "@/lib/content";
import { getAllVocabSlugs, getVocabBySlug } from "@/lib/dictionary";
import {
  buildBreadcrumbSchema,
  buildDefinedTermSchema,
  buildVocabPageMetadata,
} from "@/lib/seo";

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ word: string }>;
}

export async function generateStaticParams() {
  return getAllVocabSlugs().map((word) => ({ word }));
}

export async function generateMetadata({ params }: PageProps) {
  const { word } = await params;
  const entry = await getVocabBySlug(word);
  if (!entry) {
    return {};
  }
  return buildVocabPageMetadata(entry);
}

export default async function DictionaryEntryPage({ params }: PageProps) {
  const { word } = await params;
  const entry = await getVocabBySlug(word);
  if (!entry) {
    notFound();
  }

  const breadcrumbs = dictionaryBreadcrumbs(entry);
  const related = getRelatedForVocab(entry);

  const jsonLd = [
    buildDefinedTermSchema(entry, "vocab"),
    buildBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <article className="pb-28">
      <JsonLd schema={jsonLd} />

      <Breadcrumbs segments={breadcrumbs} />

      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-start gap-3">
          <h1 className="font-japanese text-jp-48 text-ink" lang="ja">
            {entry.word}
          </h1>
          {entry.jlptLevel && <Badge level={entry.jlptLevel} />}
        </div>

        <p className="mt-4 font-japanese text-jp-24 text-indigo" lang="ja">
          {entry.reading}
        </p>
        <p className="mt-1 font-sans text-18 text-ink-soft">{entry.romaji}</p>

        <dl className="mt-6 space-y-2">
          <div>
            <dt className="font-sans text-14 font-medium text-ink-soft">
              Meaning
            </dt>
            <dd className="mt-1 font-sans text-18 text-ink">
              {entry.meanings.join("; ")}
            </dd>
          </div>
          {entry.partOfSpeech && entry.partOfSpeech.length > 0 && (
            <div>
              <dt className="font-sans text-14 font-medium text-ink-soft">
                Part of speech
              </dt>
              <dd className="mt-1 font-sans text-16 text-ink">
                {entry.partOfSpeech.join(", ")}
              </dd>
            </div>
          )}
        </dl>
      </header>

      {entry.exampleSentence && (
        <section className="mt-8">
          <h2 className="font-display text-18 font-semibold text-ink">
            Example
          </h2>
          <blockquote className="mt-4 border-l-2 border-indigo/30 pl-4">
            <p className="font-japanese text-jp-18 text-ink" lang="ja">
              {entry.exampleSentence.japanese}
            </p>
            {entry.exampleSentence.reading && (
              <p className="mt-2 font-japanese text-jp-16 text-ink-soft" lang="ja">
                {entry.exampleSentence.reading}
              </p>
            )}
            <p className="mt-2 font-sans text-16 text-ink-soft">
              {entry.exampleSentence.english}
            </p>
          </blockquote>
        </section>
      )}

      {entry.notes && (
        <p className="mt-6 font-sans text-14 text-ink-soft">{entry.notes}</p>
      )}

      <RelatedRail items={related} />

      <DictionaryQuickActions
        slug={entry.slug}
        word={entry.word}
        romaji={entry.romaji}
      />
    </article>
  );
}
