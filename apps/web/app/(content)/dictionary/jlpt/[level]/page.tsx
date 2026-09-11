import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { DictionaryEntryList } from "@/components/dictionary/DictionaryEntryList";
import { jlptSectionBreadcrumbs } from "@/lib/content";
import { getVocabByJlptLevel } from "@/lib/dictionary";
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
    title: `JLPT ${normalized} Vocabulary — Japanese Dictionary`,
    description: `Browse JLPT ${normalized} Japanese vocabulary with readings, meanings, and example sentences.`,
    path: `/dictionary/jlpt/${level.toLowerCase()}`,
  });
}

export default async function DictionaryJlptPage({ params }: PageProps) {
  const { level } = await params;
  const normalized = normalizeJlptLevel(level);
  if (!normalized) {
    notFound();
  }

  const entries = await getVocabByJlptLevel(normalized);

  return (
    <div>
      <Breadcrumbs
        segments={jlptSectionBreadcrumbs("Dictionary", "/dictionary", normalized)}
      />

      <header>
        <h1 className="font-display text-32 font-semibold text-ink">
          JLPT {normalized} vocabulary
        </h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          {entries.length > 0
            ? `${entries.length} words at the ${normalized} level.`
            : `No ${normalized} entries yet — content is being added.`}
        </p>
      </header>

      {entries.length > 0 ? (
        <div className="mt-8">
          <DictionaryEntryList entries={entries} />
        </div>
      ) : (
        <p className="mt-8 font-sans text-16 text-ink-soft">
          <Link href="/dictionary" className="text-indigo hover:underline">
            Browse the full dictionary
          </Link>{" "}
          for available entries.
        </p>
      )}
    </div>
  );
}
