export { SITE_NAME, BASE_URL, ORGANIZATION } from "./constants";
export { compact } from "./compact";
export { buildMetadata } from "./metadata";
export {
  buildDefinedTermSchema,
  buildArticleSchema,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  serializeJsonLd,
} from "./json-ld";
export {
  buildVocabTitle,
  buildKanjiTitle,
  buildGrammarTitle,
  buildBlogTitle,
  buildVocabDescription,
  buildKanjiDescription,
} from "./titles";
export { absoluteUrl, absoluteAssetUrl, normalizePath } from "./urls";
export type {
  VocabEntry,
  KanjiEntry,
  GrammarPoint,
  BlogPost,
  BreadcrumbSegment,
  BuildMetadataParams,
  DefinedTermSource,
  ExampleSentence,
} from "./types";

import { buildMetadata } from "./metadata";
import {
  buildKanjiDescription,
  buildKanjiTitle,
  buildBlogTitle,
  buildGrammarTitle,
  buildVocabDescription,
  buildVocabTitle,
} from "./titles";
import type { BlogPost, GrammarPoint, KanjiEntry, VocabEntry } from "./types";

/** Convenience: metadata for a dictionary entry page. */
export function buildVocabPageMetadata(
  entry: VocabEntry,
  overrides?: Partial<{ ogImage: string; noIndex: boolean }>,
) {
  return buildMetadata({
    title: buildVocabTitle(entry),
    description: buildVocabDescription(entry),
    path: `/dictionary/${entry.slug}`,
    ogType: "article",
    ...overrides,
  });
}

/** Convenience: metadata for a kanji entry page. */
export function buildKanjiPageMetadata(
  entry: KanjiEntry,
  overrides?: Partial<{ ogImage: string; noIndex: boolean }>,
) {
  return buildMetadata({
    title: buildKanjiTitle(entry),
    description: buildKanjiDescription(entry),
    path: `/kanji/${entry.slug}`,
    ogType: "article",
    ...overrides,
  });
}

/** Convenience: metadata for a grammar point page. */
export function buildGrammarPageMetadata(
  entry: GrammarPoint,
  overrides?: Partial<{ ogImage: string; noIndex: boolean }>,
) {
  return buildMetadata({
    title: buildGrammarTitle(entry),
    description: entry.summary,
    path: `/grammar/${entry.slug}`,
    ogType: "article",
    ...overrides,
  });
}

/** Convenience: metadata for a blog post page. */
export function buildBlogPageMetadata(
  post: BlogPost,
  overrides?: Partial<{ noIndex: boolean }>,
) {
  return buildMetadata({
    title: buildBlogTitle(post),
    description: post.description,
    path: `/blog/${post.slug}`,
    ogImage: post.image,
    ogType: "article",
    ...overrides,
  });
}
