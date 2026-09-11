import { JLPT_LEVELS } from "@/components/ui/badge";
import { getAllPosts } from "@/lib/blog";
import { getAllVocab } from "@/lib/dictionary/catalog";
import { getAllGrammarSlugs } from "@/lib/grammar";
import { getAllKanjiAsync } from "@/lib/kanji/catalog";
import { getAllKanaRomaji } from "@/lib/kana";
import { FOOTER_SECTIONS } from "@/lib/navigation";

/** Routes excluded from the public sitemap (dev/internal/auth). */
export const SITEMAP_EXCLUDED = [
  "/style-guide",
  "/login",
  "/signup",
  "/dashboard",
];

function collectFooterRoutes(): string[] {
  const routes = new Set<string>();

  for (const section of FOOTER_SECTIONS) {
    for (const link of section.links) {
      routes.add(link.href);
    }
  }

  for (const level of JLPT_LEVELS) {
    routes.add(`/jlpt/${level.toLowerCase()}`);
  }

  return [...routes];
}

/**
 * Collect all indexable routes. Vocab and kanji slugs come from Supabase when
 * configured, with seed JSON fallback. Grammar slugs come from MDX content
 * (no grammar table in Supabase).
 */
export async function collectSitemapRoutes(): Promise<string[]> {
  const [vocab, kanji] = await Promise.all([getAllVocab(), getAllKanjiAsync()]);
  const grammarSlugs = getAllGrammarSlugs();
  const blogPosts = getAllPosts();

  const kanaRoutes = [
    "/learn/hiragana",
    "/learn/katakana",
    ...getAllKanaRomaji("hiragana").map((r) => `/learn/hiragana/${r}`),
    ...getAllKanaRomaji("katakana").map((r) => `/learn/katakana/${r}`),
  ];

  const dictionaryRoutes = [
    "/dictionary",
    "/dictionary/common",
    ...JLPT_LEVELS.map((level) => `/dictionary/jlpt/${level.toLowerCase()}`),
    ...vocab.map((entry) => `/dictionary/${entry.slug}`),
  ];

  const kanjiRoutes = [
    "/kanji",
    "/kanji/radicals",
    ...JLPT_LEVELS.map((level) => `/kanji/jlpt/${level.toLowerCase()}`),
    ...kanji.map((entry) => `/kanji/${entry.slug}`),
  ];

  const grammarRoutes = [
    "/grammar",
    "/grammar/particles",
    ...JLPT_LEVELS.map((level) => `/grammar/jlpt/${level.toLowerCase()}`),
    ...grammarSlugs.map((slug) => `/grammar/${slug}`),
  ];

  const blogRoutes = [
    "/blog",
    "/blog/study-tips",
    "/blog/jlpt",
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];

  const routes = [
    "/",
    "/search",
    "/faq",
    "/pricing",
    "/privacy",
    "/terms",
    "/learn",
    "/learn/guides",
    ...JLPT_LEVELS.map((level) => `/learn/jlpt/${level.toLowerCase()}`),
    "/tools",
    "/tools/flashcards",
    "/tools/quiz",
    "/tools/kana",
    "/tools/kana-trainer",
    ...kanaRoutes,
    ...blogRoutes,
    ...dictionaryRoutes,
    ...kanjiRoutes,
    ...grammarRoutes,
    ...collectFooterRoutes(),
  ];

  return [...new Set(routes)].filter(
    (route) => !SITEMAP_EXCLUDED.includes(route),
  );
}
