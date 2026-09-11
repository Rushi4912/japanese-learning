import { notFound } from "next/navigation";

import { SectionPage } from "@/components/content/section-page";
import { normalizeJlptLevel } from "@/lib/jlpt";

interface PageProps {
  params: Promise<{ level: string }>;
}

export default async function JlptHubPage({ params }: PageProps) {
  const { level } = await params;
  const normalized = normalizeJlptLevel(level);
  if (!normalized) notFound();

  return (
    <SectionPage
      title={`JLPT ${normalized}`}
      description={`Vocabulary, kanji, and grammar resources for JLPT ${normalized}.`}
    />
  );
}
