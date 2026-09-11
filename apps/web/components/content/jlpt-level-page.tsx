import type { JlptLevel } from "@/components/ui/badge";

import { SectionPage } from "./section-page";

interface JlptLevelPageProps {
  section: string;
  level: JlptLevel;
}

export function JlptLevelPage({ section, level }: JlptLevelPageProps) {
  return (
    <SectionPage
      title={`${section} — ${level}`}
      description={`${level} ${section.toLowerCase()} study materials. Content coming soon.`}
    />
  );
}
