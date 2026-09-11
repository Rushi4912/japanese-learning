import type { BlogPostMeta } from "@/lib/blog/types";
import type { DictionaryEntry } from "@/lib/dictionary/types";
import type { GrammarPostMeta } from "@/lib/grammar/types";
import type { KanaEntry } from "@/lib/kana/types";
import type { JlptLevel } from "@/components/ui/badge";
import type { KanjiEntry } from "@/lib/seo/types";
import type { BreadcrumbSegment } from "@/lib/seo/types";

const SCRIPT_LABEL = {
  hiragana: "Hiragana",
  katakana: "Katakana",
} as const;

export function withHome(segments: BreadcrumbSegment[]): BreadcrumbSegment[] {
  return [{ name: "Home", path: "/" }, ...segments];
}

export function dictionaryBreadcrumbs(entry: DictionaryEntry): BreadcrumbSegment[] {
  const segments: BreadcrumbSegment[] = [
    { name: "Dictionary", path: "/dictionary" },
  ];

  if (entry.jlptLevel) {
    segments.push({
      name: entry.jlptLevel,
      path: `/dictionary/jlpt/${entry.jlptLevel.toLowerCase()}`,
    });
  }

  segments.push({
    name: entry.word,
    path: `/dictionary/${entry.slug}`,
  });

  return withHome(segments);
}

export function kanjiBreadcrumbs(entry: KanjiEntry): BreadcrumbSegment[] {
  const segments: BreadcrumbSegment[] = [{ name: "Kanji", path: "/kanji" }];

  if (entry.jlptLevel) {
    segments.push({
      name: entry.jlptLevel,
      path: `/kanji/jlpt/${entry.jlptLevel.toLowerCase()}`,
    });
  }

  segments.push({
    name: entry.character,
    path: `/kanji/${entry.slug}`,
  });

  return withHome(segments);
}

export function grammarBreadcrumbs(post: GrammarPostMeta): BreadcrumbSegment[] {
  const segments: BreadcrumbSegment[] = [{ name: "Grammar", path: "/grammar" }];

  if (post.jlptLevel) {
    segments.push({
      name: post.jlptLevel,
      path: `/grammar/jlpt/${post.jlptLevel.toLowerCase()}`,
    });
  }

  segments.push({
    name: post.title,
    path: `/grammar/${post.slug}`,
  });

  return withHome(segments);
}

export function blogBreadcrumbs(post: BlogPostMeta): BreadcrumbSegment[] {
  return withHome([
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);
}

export function kanaBreadcrumbs(entry: KanaEntry): BreadcrumbSegment[] {
  return withHome([
    { name: "Learn", path: "/learn" },
    {
      name: SCRIPT_LABEL[entry.script],
      path: `/learn/${entry.script}`,
    },
    {
      name: entry.character,
      path: `/learn/${entry.script}/${entry.romaji}`,
    },
  ]);
}

export function sectionBreadcrumbs(
  section: string,
  path: string,
): BreadcrumbSegment[] {
  return withHome([{ name: section, path }]);
}

export function jlptSectionBreadcrumbs(
  section: string,
  basePath: string,
  level: JlptLevel,
): BreadcrumbSegment[] {
  return withHome([
    { name: section, path: basePath },
    {
      name: level,
      path: `${basePath}/jlpt/${level.toLowerCase()}`,
    },
  ]);
}

export function categoryBreadcrumbs(
  section: string,
  basePath: string,
  category: string,
  categoryPath: string,
): BreadcrumbSegment[] {
  return withHome([
    { name: section, path: basePath },
    { name: category, path: categoryPath },
  ]);
}

export function kanaPillarBreadcrumbs(
  script: KanaEntry["script"],
): BreadcrumbSegment[] {
  return withHome([
    { name: "Learn", path: "/learn" },
    { name: SCRIPT_LABEL[script], path: `/learn/${script}` },
  ]);
}
