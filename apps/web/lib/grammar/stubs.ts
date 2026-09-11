/**
 * @deprecated Use getGrammarPointMeta from @/lib/grammar instead.
 * Kept for any legacy imports during the MDX migration.
 */
import { getGrammarPointMeta, getAllGrammarPosts, toGrammarPoint } from "./posts";
import type { GrammarPoint } from "@/lib/seo/types";

export function getGrammarStub(slug: string): GrammarPoint | null {
  return getGrammarPointMeta(slug);
}

export function getAllGrammarStubs(): GrammarPoint[] {
  return getAllGrammarPosts().map(toGrammarPoint);
}
