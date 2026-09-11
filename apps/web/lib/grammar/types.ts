import type { JlptLevel } from "@/components/ui/badge";

export const GRAMMAR_CATEGORIES = [
  "particles",
  "copula",
  "counters",
  "verbs",
  "adjectives",
  "other",
] as const;

export type GrammarCategory = (typeof GRAMMAR_CATEGORIES)[number];

export interface GrammarFrontmatter {
  title: string;
  description: string;
  titleReading?: string;
  jlptLevel?: JlptLevel;
  category: GrammarCategory;
  publishedAt: string;
  updatedAt?: string;
  relatedSlugs?: string[];
}

export interface GrammarPost extends GrammarFrontmatter {
  slug: string;
  content: string;
}

export type GrammarPostMeta = Omit<GrammarPost, "content">;
