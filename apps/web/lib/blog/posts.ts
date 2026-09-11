import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import type { BlogFrontmatter, BlogPost, BlogPostMeta } from "./types";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

function parseFrontmatter(data: Record<string, unknown>, slug: string): BlogFrontmatter {
  const tags = Array.isArray(data.tags)
    ? data.tags.filter((tag): tag is string => typeof tag === "string")
    : [];

  if (typeof data.title !== "string" || typeof data.description !== "string") {
    throw new Error(`Invalid frontmatter in ${slug}.mdx: title and description required.`);
  }

  if (typeof data.date !== "string") {
    throw new Error(`Invalid frontmatter in ${slug}.mdx: date required.`);
  }

  return {
    title: data.title,
    description: data.description,
    date: data.date,
    tags,
    ogImage: typeof data.ogImage === "string" ? data.ogImage : undefined,
  };
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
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

export function getAllPosts(): BlogPostMeta[] {
  return getAllPostSlugs()
    .map((slug) => {
      const post = getPostBySlug(slug);
      if (!post) {
        return null;
      }
      const { content: _content, ...meta } = post;
      return meta;
    })
    .filter((post): post is BlogPostMeta => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
