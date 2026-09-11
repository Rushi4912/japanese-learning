import { getAllPosts, getPostBySlug } from "@/lib/blog";
import type { BlogPostMeta } from "@/lib/blog/types";
import { getSeedVocabCatalog } from "@/lib/dictionary/catalog";
import type { DictionaryEntry } from "@/lib/dictionary/types";
import {
  getAllGrammarPosts,
  getGrammarBySlug,
  getGrammarPointMeta,
} from "@/lib/grammar";
import type { GrammarPostMeta } from "@/lib/grammar/types";
import {
  extractKanjiCharacters,
  getAllKanji,
  getKanjiByCharacter,
  getKanjiBySlug,
  getVocabForKanji,
} from "@/lib/kanji";
import type { KanjiEntry } from "@/lib/seo/types";
import type { RelatedItem } from "./types";

const MAX_RELATED = 12;
const MAX_SAME_JLPT = 5;

interface GrammarPattern {
  slug: string;
  test: (text: string) => boolean;
}

const EXAMPLE_GRAMMAR_PATTERNS: GrammarPattern[] = [
  { slug: "desu", test: (t) => /です/.test(t) },
  { slug: "particle-wa", test: (t) => /は/.test(t) },
  { slug: "particle-ga", test: (t) => /が/.test(t) },
  { slug: "particle-o", test: (t) => /を/.test(t) },
  { slug: "particle-ni", test: (t) => /に/.test(t) },
  { slug: "particle-de", test: (t) => /で/.test(t) },
];

const LINK_PATTERNS = {
  vocab: /\/dictionary\/([a-z0-9-]+)/g,
  kanji: /\/kanji\/([a-z0-9-]+)/g,
  grammar: /\/grammar\/([a-z0-9-]+)/g,
  blog: /\/blog\/([a-z0-9-]+)/g,
} as const;

function dedupeItems(items: RelatedItem[]): RelatedItem[] {
  const seen = new Set<string>();
  const result: RelatedItem[] = [];

  for (const item of items) {
    const key = `${item.kind}:${item.slug}`;
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    result.push(item);
    if (result.length >= MAX_RELATED) {
      break;
    }
  }

  return result;
}

function vocabItem(
  entry: DictionaryEntry,
  subtitle?: string,
): RelatedItem {
  return {
    kind: "vocab",
    slug: entry.slug,
    href: `/dictionary/${entry.slug}`,
    title: entry.word,
    subtitle: subtitle ?? `${entry.reading} — ${entry.meanings.join(", ")}`,
  };
}

function kanjiItem(entry: KanjiEntry, subtitle?: string): RelatedItem {
  return {
    kind: "kanji",
    slug: entry.slug,
    href: `/kanji/${entry.slug}`,
    title: entry.character,
    subtitle: subtitle ?? entry.meanings.join(", "),
  };
}

function grammarItem(
  slug: string,
  title: string,
  subtitle?: string,
): RelatedItem | null {
  if (!getGrammarPointMeta(slug)) {
    return null;
  }
  return {
    kind: "grammar",
    slug,
    href: `/grammar/${slug}`,
    title,
    subtitle,
  };
}

function blogItem(post: BlogPostMeta, subtitle?: string): RelatedItem {
  return {
    kind: "blog",
    slug: post.slug,
    href: `/blog/${post.slug}`,
    title: post.title,
    subtitle: subtitle ?? post.description,
  };
}

function parseContentLinks(content: string): RelatedItem[] {
  const items: RelatedItem[] = [];

  for (const slug of content.matchAll(LINK_PATTERNS.vocab)) {
    const entry = getSeedVocabCatalog().find((v) => v.slug === slug[1]);
    if (entry) {
      items.push(vocabItem(entry, "Linked from this page"));
    }
  }

  for (const slug of content.matchAll(LINK_PATTERNS.kanji)) {
    const entry = getKanjiBySlug(slug[1]);
    if (entry) {
      items.push(kanjiItem(entry, "Linked from this page"));
    }
  }

  for (const slug of content.matchAll(LINK_PATTERNS.grammar)) {
    const post = getGrammarBySlug(slug[1]);
    if (post) {
      const item = grammarItem(post.slug, post.title, "Linked from this page");
      if (item) {
        items.push(item);
      }
    }
  }

  for (const slug of content.matchAll(LINK_PATTERNS.blog)) {
    const post = getPostBySlug(slug[1]);
    if (post) {
      items.push(blogItem(post, "Linked from this page"));
    }
  }

  return items;
}

function findGrammarInExample(entry: DictionaryEntry): RelatedItem[] {
  const example = entry.exampleSentence;
  if (!example) {
    return [];
  }

  const haystack = `${example.japanese}${example.reading ?? ""}`;
  const items: RelatedItem[] = [];

  for (const pattern of EXAMPLE_GRAMMAR_PATTERNS) {
    if (!pattern.test(haystack)) {
      continue;
    }
    const point = getGrammarPointMeta(pattern.slug);
    if (point) {
      const item = grammarItem(
        point.slug,
        point.title,
        "Used in the example sentence",
      );
      if (item) {
        items.push(item);
      }
    }
  }

  return items;
}

function findBlogMentioningDictionary(slug: string): RelatedItem[] {
  return getAllPosts()
    .filter((post) => {
      const full = getPostBySlug(post.slug);
      return full?.content.includes(`/dictionary/${slug}`) ?? false;
    })
    .map((post) => blogItem(post, "Mentions this word"));
}

function findBlogMentioningKanji(slug: string): RelatedItem[] {
  return getAllPosts()
    .filter((post) => {
      const full = getPostBySlug(post.slug);
      return full?.content.includes(`/kanji/${slug}`) ?? false;
    })
    .map((post) => blogItem(post, "Mentions this kanji"));
}

function findBlogMentioningGrammar(slug: string): RelatedItem[] {
  return getAllPosts()
    .filter((post) => {
      const full = getPostBySlug(post.slug);
      return full?.content.includes(`/grammar/${slug}`) ?? false;
    })
    .map((post) => blogItem(post, "Mentions this grammar point"));
}

function sameJlptVocab(
  entry: DictionaryEntry,
  excludeSlug: string,
): RelatedItem[] {
  if (!entry.jlptLevel) {
    return [];
  }

  return getSeedVocabCatalog()
    .filter(
      (v) => v.jlptLevel === entry.jlptLevel && v.slug !== excludeSlug,
    )
    .sort((a, b) => a.reading.localeCompare(b.reading, "ja"))
    .slice(0, MAX_SAME_JLPT)
    .map((v) => vocabItem(v, `Also ${entry.jlptLevel}`));
}

function sameJlptKanji(entry: KanjiEntry, excludeSlug: string): RelatedItem[] {
  if (!entry.jlptLevel) {
    return [];
  }

  return getAllKanji()
    .filter((k) => k.jlptLevel === entry.jlptLevel && k.slug !== excludeSlug)
    .sort((a, b) => (a.strokeCount ?? 0) - (b.strokeCount ?? 0))
    .slice(0, MAX_SAME_JLPT)
    .map((k) => kanjiItem(k, `Also ${entry.jlptLevel}`));
}

function sameCategoryGrammar(
  post: GrammarPostMeta,
  excludeSlug: string,
): RelatedItem[] {
  return getAllGrammarPosts()
    .filter(
      (g) => g.category === post.category && g.slug !== excludeSlug,
    )
    .slice(0, MAX_SAME_JLPT)
    .map((g) => {
      const item = grammarItem(g.slug, g.title, `Also in ${g.category}`);
      return item!;
    })
    .filter(Boolean);
}

function sharedTagBlog(post: BlogPostMeta, excludeSlug: string): RelatedItem[] {
  if (post.tags.length === 0) {
    return [];
  }

  const tagSet = new Set(post.tags);
  return getAllPosts()
    .filter(
      (p) =>
        p.slug !== excludeSlug && p.tags.some((tag) => tagSet.has(tag)),
    )
    .slice(0, MAX_SAME_JLPT)
    .map((p) => blogItem(p, "Shared topic"));
}

export function getRelatedForVocab(entry: DictionaryEntry): RelatedItem[] {
  const items: RelatedItem[] = [];

  for (const character of extractKanjiCharacters(entry.word)) {
    const kanji = getKanjiByCharacter(character);
    if (kanji) {
      items.push(kanjiItem(kanji, "Kanji in this word"));
    }
  }

  items.push(...findGrammarInExample(entry));
  items.push(...findBlogMentioningDictionary(entry.slug));
  items.push(...sameJlptVocab(entry, entry.slug));

  return dedupeItems(items);
}

export async function getRelatedForKanji(
  entry: KanjiEntry,
): Promise<RelatedItem[]> {
  const items: RelatedItem[] = [];

  const vocab = await getVocabForKanji(entry.character);
  items.push(...vocab.map((v) => vocabItem(v, "Contains this kanji")));

  items.push(...sameJlptKanji(entry, entry.slug));
  items.push(...findBlogMentioningKanji(entry.slug));

  return dedupeItems(items);
}

export function getRelatedForGrammar(post: GrammarPostMeta): RelatedItem[] {
  const items: RelatedItem[] = [];

  if (post.relatedSlugs) {
    for (const slug of post.relatedSlugs) {
      const related = getGrammarBySlug(slug);
      if (related) {
        const item = grammarItem(
          related.slug,
          related.title,
          "Related grammar",
        );
        if (item) {
          items.push(item);
        }
      }
    }
  }

  const full = getGrammarBySlug(post.slug);
  if (full) {
    items.push(...parseContentLinks(full.content));
  }

  items.push(...sameCategoryGrammar(post, post.slug));
  items.push(...findBlogMentioningGrammar(post.slug));

  return dedupeItems(items);
}

export function getRelatedForBlog(post: BlogPostMeta): RelatedItem[] {
  const full = getPostBySlug(post.slug);
  const items: RelatedItem[] = [];

  if (full) {
    items.push(...parseContentLinks(full.content));
  }

  items.push(...sharedTagBlog(post, post.slug));

  return dedupeItems(items);
}

/** @deprecated Use getRelatedForVocab from @/lib/content/related */
export function getDictionaryRelatedLinks(entry: DictionaryEntry) {
  const items = getRelatedForVocab(entry);
  return {
    kanji: items
      .filter((i) => i.kind === "kanji")
      .map((i) => ({
        character: i.title,
        slug: i.slug,
        meanings: i.subtitle?.split(", ") ?? [],
      })),
    grammar: items
      .filter((i) => i.kind === "grammar")
      .map((i) => ({ slug: i.slug, title: i.title })),
    blog: items
      .filter((i) => i.kind === "blog")
      .map((i) => ({
        slug: i.slug,
        title: i.title,
        description: i.subtitle ?? "",
      })),
  };
}
