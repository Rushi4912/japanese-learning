import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { GrammarEntryList } from "@/components/grammar/GrammarEntryList";
import { jlptSectionBreadcrumbs } from "@/lib/content";
import { getGrammarByJlptLevel } from "@/lib/grammar";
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
    title: `JLPT ${normalized} Grammar — Japanese Grammar Points`,
    description: `Grammar explanations for JLPT ${normalized} — particles, copula, counters, and more.`,
    path: `/grammar/jlpt/${level.toLowerCase()}`,
  });
}

export default async function GrammarJlptPage({ params }: PageProps) {
  const { level } = await params;
  const normalized = normalizeJlptLevel(level);
  if (!normalized) {
    notFound();
  }

  const entries = getGrammarByJlptLevel(normalized);

  return (
    <div>
      <Breadcrumbs
        segments={jlptSectionBreadcrumbs("Grammar", "/grammar", normalized)}
      />

      <header>
        <h1 className="font-display text-32 font-semibold text-ink">
          JLPT {normalized} grammar
        </h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          {entries.length > 0
            ? `${entries.length} grammar points at the ${normalized} level.`
            : `No ${normalized} grammar yet — content is being added.`}
        </p>
      </header>

      {entries.length > 0 ? (
        <div className="mt-8">
          <GrammarEntryList entries={entries} />
        </div>
      ) : (
        <p className="mt-8 font-sans text-16 text-ink-soft">
          <Link href="/grammar" className="text-indigo hover:underline">
            Browse all grammar
          </Link>{" "}
          for available entries.
        </p>
      )}
    </div>
  );
}
