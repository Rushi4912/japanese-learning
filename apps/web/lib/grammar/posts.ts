import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import { JLPT_LEVELS, type JlptLevel } from "@/components/ui/badge";
import type { GrammarPoint } from "@/lib/seo/types";
import {
  GRAMMAR_CATEGORIES,
  type GrammarCategory,
  type GrammarFrontmatter,
  type GrammarPost,
  type GrammarPostMeta,
} from "./types";

const GRAMMAR_DIR = path.join(process.cwd(), "content/grammar");

function isJlptLevel(value: unknown): value is JlptLevel {
  return typeof value === "string" && JLPT_LEVELS.includes(value as JlptLevel);
}

function isGrammarCategory(value: unknown): value is GrammarCategory {
  return (
    typeof value === "string" &&
    GRAMMAR_CATEGORIES.includes(value as GrammarCategory)
  );
}

function parseFrontmatter(
  data: Record<string, unknown>,
  slug: string,
): GrammarFrontmatter {
  if (typeof data.title !== "string" || typeof data.description !== "string") {
    throw new Error(
      `Invalid frontmatter in ${slug}.mdx: title and description required.`,
    );
  }

  if (typeof data.publishedAt !== "string") {
    throw new Error(`Invalid frontmatter in ${slug}.mdx: publishedAt required.`);
  }

  if (!isGrammarCategory(data.category)) {
    throw new Error(
      `Invalid frontmatter in ${slug}.mdx: category must be one of ${GRAMMAR_CATEGORIES.join(", ")}.`,
    );
  }

  const relatedSlugs = Array.isArray(data.relatedSlugs)
    ? data.relatedSlugs.filter((s): s is string => typeof s === "string")
    : undefined;

  return {
    title: data.title,
    description: data.description,
    titleReading:
      typeof data.titleReading === "string" ? data.titleReading : undefined,
    jlptLevel: isJlptLevel(data.jlptLevel) ? data.jlptLevel : undefined,
    category: data.category,
    publishedAt: data.publishedAt,
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : undefined,
    relatedSlugs,
  };
}

export function getAllGrammarSlugs(): string[] {
  if (!fs.existsSync(GRAMMAR_DIR)) {
    return [];
  }

  return fs
    .readdirSync(GRAMMAR_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getGrammarBySlug(slug: string): GrammarPost | null {
  const filePath = path.join(GRAMMAR_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = parseFrontmatter(data, slug);

  return {
    slug,
    ...frontmatter,
    content,
  };
}

export function getAllGrammarPosts(): GrammarPostMeta[] {
  return getAllGrammarSlugs()
    .map((slug) => {
      const post = getGrammarBySlug(slug);
      if (!post) {
        return null;
      }
      const { content: _content, ...meta } = post;
      return meta;
    })
    .filter((post): post is GrammarPostMeta => post !== null)
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getGrammarByJlptLevel(level: JlptLevel): GrammarPostMeta[] {
  return getAllGrammarPosts().filter((post) => post.jlptLevel === level);
}

export function getGrammarByCategory(
  category: GrammarCategory,
): GrammarPostMeta[] {
  return getAllGrammarPosts().filter((post) => post.category === category);
}

/** Shape used by lib/seo and dictionary related-link resolution. */
export function toGrammarPoint(meta: GrammarPostMeta): GrammarPoint {
  return {
    slug: meta.slug,
    title: meta.title,
    titleReading: meta.titleReading,
    summary: meta.description,
    jlptLevel: meta.jlptLevel,
    publishedAt: meta.publishedAt,
    updatedAt: meta.updatedAt,
    relatedSlugs: meta.relatedSlugs,
  };
}

export function getGrammarPointMeta(slug: string): GrammarPoint | null {
  const post = getGrammarBySlug(slug);
  if (!post) {
    return null;
  }
  const { content: _content, description, ...rest } = post;
  return {
    ...rest,
    summary: description,
  };
}
