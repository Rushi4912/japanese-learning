import { JLPT_LEVELS, type JlptLevel } from "@/components/ui/badge";

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Learn", href: "/learn" },
  { label: "Dictionary", href: "/dictionary" },
  { label: "Kanji", href: "/kanji" },
  { label: "Grammar", href: "/grammar" },
  { label: "Blog", href: "/blog" },
  { label: "Tools", href: "/tools" },
];

export const SEARCH_PATH = "/search";

export interface FooterSection {
  title: string;
  links: NavItem[];
}

function jlptLinks(basePath: string): NavItem[] {
  return JLPT_LEVELS.map((level) => ({
    label: level,
    href: `${basePath}/jlpt/${level.toLowerCase()}`,
  }));
}

/** Sitemap-style footer sections — deliberate crawl-path redundancy. */
export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "Learn",
    links: [
      { label: "Getting started", href: "/learn" },
      { label: "Study guides", href: "/learn/guides" },
      ...jlptLinks("/learn"),
    ],
  },
  {
    title: "Dictionary",
    links: [
      { label: "Browse words", href: "/dictionary" },
      { label: "Common words", href: "/dictionary/common" },
      ...jlptLinks("/dictionary"),
    ],
  },
  {
    title: "Kanji",
    links: [
      { label: "Kanji index", href: "/kanji" },
      { label: "Radicals", href: "/kanji/radicals" },
      ...jlptLinks("/kanji"),
    ],
  },
  {
    title: "Grammar",
    links: [
      { label: "Grammar index", href: "/grammar" },
      { label: "Particles", href: "/grammar/particles" },
      ...jlptLinks("/grammar"),
    ],
  },
  {
    title: "Blog",
    links: [
      { label: "All posts", href: "/blog" },
      { label: "Study tips", href: "/blog/study-tips" },
      { label: "JLPT prep", href: "/blog/jlpt" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "All tools", href: "/tools" },
      { label: "Flashcards", href: "/tools/flashcards" },
      { label: "Quiz", href: "/tools/quiz" },
      { label: "Kana trainer", href: "/tools/kana-trainer" },
    ],
  },
];

export const FOOTER_JLPT_LEVELS: JlptLevel[] = [...JLPT_LEVELS];

export const FOOTER_UTILITY_LINKS: NavItem[] = [
  { label: "FAQ", href: "/faq" },
  { label: "Pricing", href: "/pricing" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
