export type RelatedItemKind = "vocab" | "kanji" | "grammar" | "blog";

export interface RelatedItem {
  kind: RelatedItemKind;
  slug: string;
  href: string;
  /** Primary label — Japanese for vocab/kanji, title for grammar/blog. */
  title: string;
  /** Secondary line — reading, meanings, description, or relation hint. */
  subtitle?: string;
}
