import { notFound } from "next/navigation";

import { JlptLevelPage } from "@/components/content/jlpt-level-page";
import { normalizeJlptLevel } from "@/lib/jlpt";

interface PageProps {
  params: Promise<{ level: string }>;
}

export default async function LearnJlptPage({ params }: PageProps) {
  const { level } = await params;
  const normalized = normalizeJlptLevel(level);
  if (!normalized) notFound();

  return <JlptLevelPage section="Learn" level={normalized} />;
}
