import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { KanjiEntryList } from "@/components/kanji/KanjiEntryList";
import { jlptSectionBreadcrumbs } from "@/lib/content";
import { getKanjiByJlptLevel } from "@/lib/kanji";
import { normalizeJlptLevel } from "@/lib/jlpt";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ level: string }>;
}

export async function generateStaticParams() {
  return ["n5", "n4", "n3", "n2", "n1"].map((level) => ({ level }));
}

export async function generateMetadata({ params }: PageProps) {
  const { level } = await params;
  const normalized = normalizeJlptLevel(level);
  if (!normalized) {
    return {};
  }

  return buildMetadata({
    title: `JLPT ${normalized} Kanji — Readings, Meanings & Stroke Order`,
    description: `Browse JLPT ${normalized} kanji with on'yomi, kun'yomi, stroke count, and dictionary links.`,
    path: `/kanji/jlpt/${level.toLowerCase()}`,
  });
}

export default async function KanjiJlptPage({ params }: PageProps) {
  const { level } = await params;
  const normalized = normalizeJlptLevel(level);
  if (!normalized) {
    notFound();
  }

  const entries = await getKanjiByJlptLevel(normalized);

  return (
    <div>
      <Breadcrumbs
        segments={jlptSectionBreadcrumbs("Kanji", "/kanji", normalized)}
      />

      <header>
        <h1 className="font-display text-32 font-semibold text-ink">
          JLPT {normalized} kanji
        </h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          {entries.length > 0
            ? `${entries.length} kanji at the ${normalized} level.`
            : `No ${normalized} kanji yet — content is being added.`}
        </p>
      </header>

      {entries.length > 0 ? (
        <div className="mt-8">
          <KanjiEntryList entries={entries} />
        </div>
      ) : (
        <p className="mt-8 font-sans text-16 text-ink-soft">
          <Link href="/kanji" className="text-indigo hover:underline">
            Browse all kanji
          </Link>{" "}
          for available entries.
        </p>
      )}
    </div>
  );
}
