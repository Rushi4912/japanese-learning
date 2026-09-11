import type { Metadata } from "next";
import Link from "next/link";

import { GrammarEntryList } from "@/components/grammar/GrammarEntryList";
import { JLPT_LEVELS } from "@/components/ui/badge";
import { Divider } from "@/components/ui/divider";
import {
  getAllGrammarPosts,
  getGrammarByCategory,
  GRAMMAR_CATEGORIES,
  type GrammarCategory,
} from "@/lib/grammar";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

const CATEGORY_LABELS: Record<GrammarCategory, string> = {
  particles: "Particles",
  copula: "Copula",
  counters: "Counters",
  verbs: "Verbs",
  adjectives: "Adjectives",
  other: "Other",
};

export const metadata: Metadata = buildMetadata({
  title: "Japanese Grammar — Particles, Copula & More",
  description:
    "Grammar points explained with clear examples. Browse by JLPT level or category — every link is a real page crawlers can follow.",
  path: "/grammar",
});

export default function GrammarIndexPage() {
  const posts = getAllGrammarPosts();

  const levelCounts = JLPT_LEVELS.map((level) => ({
    level,
    count: posts.filter((post) => post.jlptLevel === level).length,
  }));

  const categoriesWithPosts = GRAMMAR_CATEGORIES.filter(
    (category) => getGrammarByCategory(category).length > 0,
  );

  return (
    <div>
      <header>
        <h1 className="font-display text-32 font-semibold text-ink">Grammar</h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          Japanese grammar points explained with clear examples from N5 to N1.
          Browse by JLPT level or particle type — all server-rendered links, no
          JavaScript required for crawlers.
        </p>
      </header>

      <nav className="mt-8" aria-label="Browse by JLPT level">
        <h2 className="font-display text-18 font-semibold text-ink">
          Browse by JLPT level
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {levelCounts.map(({ level, count }) => (
            <li key={level}>
              <Link
                href={`/grammar/jlpt/${level.toLowerCase()}`}
                className="inline-flex items-center gap-2 rounded border border-border bg-sand px-4 py-2 font-sans text-14 text-ink transition-colors hover:border-indigo/30"
              >
                {level}
                {count > 0 && (
                  <span className="text-ink-soft">({count})</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Divider className="my-10" />

      <nav aria-label="Browse by category">
        <h2 className="font-display text-18 font-semibold text-ink">
          Browse by type
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {categoriesWithPosts.map((category) => {
            const count = getGrammarByCategory(category).length;
            return (
              <li key={category}>
                <a
                  href={`#category-${category}`}
                  className="inline-flex items-center gap-2 rounded border border-border bg-sand px-3 py-1.5 font-sans text-14 text-indigo transition-colors hover:border-indigo/30"
                >
                  {CATEGORY_LABELS[category]}
                  <span className="text-ink-soft">({count})</span>
                </a>
              </li>
            );
          })}
          <li>
            <Link
              href="/grammar/particles"
              className="inline-flex items-center gap-2 rounded border border-border bg-sand px-3 py-1.5 font-sans text-14 text-indigo transition-colors hover:border-indigo/30"
            >
              All particles
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mt-10 space-y-12">
        {categoriesWithPosts.map((category) => (
          <GrammarEntryList
            key={category}
            id={`category-${category}`}
            title={CATEGORY_LABELS[category]}
            entries={getGrammarByCategory(category)}
          />
        ))}
      </div>
    </div>
  );
}
