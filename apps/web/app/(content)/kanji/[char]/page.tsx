import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { RelatedRail } from "@/components/content/RelatedRail";
import { KanjiStrokeOrder } from "@/components/kanji/KanjiStrokeOrder";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getRelatedForKanji, kanjiBreadcrumbs } from "@/lib/content";
import { getAllKanjiSlugs, getKanjiBySlugAsync } from "@/lib/kanji";
import {
  buildBreadcrumbSchema,
  buildDefinedTermSchema,
  buildKanjiPageMetadata,
} from "@/lib/seo";

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ char: string }>;
}

export async function generateStaticParams() {
  return getAllKanjiSlugs().map((char) => ({ char }));
}

export async function generateMetadata({ params }: PageProps) {
  const { char } = await params;
  const entry = await getKanjiBySlugAsync(char);
  if (!entry) {
    return {};
  }
  return buildKanjiPageMetadata(entry);
}

export default async function KanjiEntryPage({ params }: PageProps) {
  const { char } = await params;
  const entry = await getKanjiBySlugAsync(char);
  if (!entry) {
    notFound();
  }

  const breadcrumbs = kanjiBreadcrumbs(entry);
  const related = await getRelatedForKanji(entry);

  const jsonLd = [
    buildDefinedTermSchema(entry, "kanji"),
    buildBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <article className="pb-12">
      <JsonLd schema={jsonLd} />

      <Breadcrumbs segments={breadcrumbs} />

      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-start gap-3">
          <h1 className="font-japanese text-jp-48 text-ink" lang="ja">
            {entry.character}
          </h1>
          {entry.jlptLevel && <Badge level={entry.jlptLevel} />}
        </div>

        <p className="mt-4 font-sans text-18 text-ink">
          {entry.meanings.join("; ")}
        </p>

        {entry.primaryReading && (
          <p className="mt-2 font-japanese text-jp-18 text-indigo" lang="ja">
            {entry.primaryReading}
          </p>
        )}

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {entry.onyomi && entry.onyomi.length > 0 && (
            <div>
              <dt className="font-sans text-14 font-medium text-ink-soft">
                On&apos;yomi
              </dt>
              <dd className="mt-1 font-japanese text-jp-16 text-ink" lang="ja">
                {entry.onyomi.join("、")}
              </dd>
            </div>
          )}
          {entry.kunyomi && entry.kunyomi.length > 0 && (
            <div>
              <dt className="font-sans text-14 font-medium text-ink-soft">
                Kun&apos;yomi
              </dt>
              <dd className="mt-1 font-japanese text-jp-16 text-ink" lang="ja">
                {entry.kunyomi.join("、")}
              </dd>
            </div>
          )}
          {entry.strokeCount !== undefined && (
            <div>
              <dt className="font-sans text-14 font-medium text-ink-soft">
                Stroke count
              </dt>
              <dd className="mt-1 font-sans text-16 text-ink">
                {entry.strokeCount}
              </dd>
            </div>
          )}
          {entry.radical && (
            <div>
              <dt className="font-sans text-14 font-medium text-ink-soft">
                Radical
              </dt>
              <dd className="mt-1 font-japanese text-jp-16 text-ink" lang="ja">
                {entry.radical}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <Tabs defaultValue="strokes" className="mt-8">
        <TabsList>
          <TabsTrigger value="strokes">Stroke order</TabsTrigger>
          <TabsTrigger value="examples">Example words</TabsTrigger>
        </TabsList>
        <TabsContent value="strokes">
          <KanjiStrokeOrder entry={entry} />
        </TabsContent>
        <TabsContent value="examples">
          {entry.exampleWords && entry.exampleWords.length > 0 ? (
            <ul className="space-y-2">
              {entry.exampleWords.map((word) => (
                <li
                  key={word}
                  className="rounded border border-border bg-sand px-4 py-3 font-japanese text-jp-18 text-ink"
                  lang="ja"
                >
                  {word}
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-sans text-16 text-ink-soft">
              Example compounds coming soon.
            </p>
          )}
        </TabsContent>
      </Tabs>

      <RelatedRail items={related} />
    </article>
  );
}
