import { compact } from "./compact";
import { ORGANIZATION, SITE_NAME } from "./constants";
import { absoluteAssetUrl, absoluteUrl } from "./urls";
import type {
  BlogPost,
  BreadcrumbSegment,
  DefinedTermSource,
  GrammarPoint,
  KanjiEntry,
  VocabEntry,
} from "./types";

type JsonLdObject = Record<string, unknown>;

function definedTermSetUrl(source: DefinedTermSource): string {
  return source === "vocab"
    ? absoluteUrl("/dictionary")
    : absoluteUrl("/kanji");
}

function definedTermPageUrl(source: DefinedTermSource, slug: string): string {
  return source === "vocab"
    ? absoluteUrl(`/dictionary/${slug}`)
    : absoluteUrl(`/kanji/${slug}`);
}

function buildVocabDefinedTerm(entry: VocabEntry): JsonLdObject {
  const schema: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: entry.word,
    url: definedTermPageUrl("vocab", entry.slug),
    inDefinedTermSet: definedTermSetUrl("vocab"),
    alternateName: entry.reading,
    description:
      entry.meanings.length > 0 ? entry.meanings.join("; ") : undefined,
  };

  if (entry.partOfSpeech?.length) {
    schema.termCode = entry.partOfSpeech.join(", ");
  }

  if (entry.jlptLevel) {
    schema.educationalLevel = entry.jlptLevel;
  }

  if (entry.exampleSentence) {
    schema.subjectOf = compact({
      "@type": "CreativeWork",
      text: entry.exampleSentence.japanese,
      inLanguage: "ja",
      description: entry.exampleSentence.english,
    });
  }

  return compact(schema);
}

function buildKanjiDefinedTerm(entry: KanjiEntry): JsonLdObject {
  const altNames: string[] = [];
  if (entry.primaryReading) {
    altNames.push(entry.primaryReading);
  }
  for (const reading of [...(entry.onyomi ?? []), ...(entry.kunyomi ?? [])]) {
    if (!altNames.includes(reading)) {
      altNames.push(reading);
    }
  }

  const schema: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: entry.character,
    url: definedTermPageUrl("kanji", entry.slug),
    inDefinedTermSet: definedTermSetUrl("kanji"),
    description:
      entry.meanings.length > 0 ? entry.meanings.join("; ") : undefined,
    alternateName:
      altNames.length === 1
        ? altNames[0]
        : altNames.length > 1
          ? altNames
          : undefined,
  };

  if (entry.jlptLevel) {
    schema.educationalLevel = entry.jlptLevel;
  }

  if (entry.strokeCount !== undefined) {
    schema.additionalProperty = {
      "@type": "PropertyValue",
      name: "strokeCount",
      value: entry.strokeCount,
    };
  }

  return compact(schema);
}

/** JSON-LD for dictionary vocabulary and kanji entries (schema.org DefinedTerm). */
export function buildDefinedTermSchema(
  entry: VocabEntry | KanjiEntry,
  source: DefinedTermSource,
): JsonLdObject {
  return source === "vocab"
    ? buildVocabDefinedTerm(entry as VocabEntry)
    : buildKanjiDefinedTerm(entry as KanjiEntry);
}

/** JSON-LD for grammar point pages (schema.org Article). */
export function buildArticleSchema(entry: GrammarPoint): JsonLdObject {
  const schema: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.title,
    description: entry.summary,
    url: absoluteUrl(`/grammar/${entry.slug}`),
    inLanguage: "en",
    author: ORGANIZATION,
    publisher: ORGANIZATION,
    mainEntityOfPage: absoluteUrl(`/grammar/${entry.slug}`),
    datePublished: entry.publishedAt,
    dateModified: entry.updatedAt ?? entry.publishedAt,
    alternativeHeadline: entry.titleReading,
    educationalLevel: entry.jlptLevel,
  };

  return compact(schema);
}

/** JSON-LD for blog posts (schema.org BlogPosting). */
export function buildBlogPostingSchema(post: BlogPost): JsonLdObject {
  const schema: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(`/blog/${post.slug}`),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: post.author
      ? { "@type": "Person", name: post.author }
      : ORGANIZATION,
    publisher: ORGANIZATION,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    inLanguage: "en",
    isPartOf: {
      "@type": "Blog",
      name: `${SITE_NAME} Blog`,
      url: absoluteUrl("/blog"),
    },
    image: post.image ? absoluteAssetUrl(post.image) : undefined,
    keywords: post.tags?.length ? post.tags.join(", ") : undefined,
  };

  return compact(schema);
}

/** JSON-LD BreadcrumbList from ordered path segments. */
export function buildBreadcrumbSchema(
  segments: BreadcrumbSegment[],
): JsonLdObject {
  const itemListElement = segments.map((segment, index) =>
    compact({
      "@type": "ListItem",
      position: index + 1,
      name: segment.name,
      item: absoluteUrl(segment.path),
    }),
  );

  return compact({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  });
}

/** Serialize JSON-LD for a `<script type="application/ld+json">` tag. */
export function serializeJsonLd(
  schema: JsonLdObject | JsonLdObject[],
): string {
  const payload = Array.isArray(schema)
    ? schema.map((item) => compact(item))
    : compact(schema);
  return JSON.stringify(payload);
}
