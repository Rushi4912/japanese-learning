import { notFound } from "next/navigation";

import { BlogPostBody } from "@/components/blog/BlogPostBody";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { RelatedRail } from "@/components/content/RelatedRail";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog";
import { blogBreadcrumbs, getRelatedForBlog } from "@/lib/content";
import {
  buildBlogPageMetadata,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {};
  }

  return buildBlogPageMetadata({
    slug: post.slug,
    title: post.title,
    description: post.description,
    publishedAt: post.date,
    tags: post.tags,
    image: post.ogImage,
  });
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const breadcrumbs = blogBreadcrumbs(post);
  const related = getRelatedForBlog(post);

  const jsonLd = [
    buildBlogPostingSchema({
      slug: post.slug,
      title: post.title,
      description: post.description,
      publishedAt: post.date,
      tags: post.tags,
      image: post.ogImage,
    }),
    buildBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <article>
      <JsonLd schema={jsonLd} />

      <Breadcrumbs segments={breadcrumbs} />

      <header className="border-b border-border pb-8">
        <time
          dateTime={post.date}
          className="font-sans text-14 text-ink-soft"
        >
          {formatDate(post.date)}
        </time>
        <h1 className="mt-2 font-display text-32 font-semibold text-ink">
          {post.title}
        </h1>
        {post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-border px-2 py-0.5 font-sans text-14 text-ink-soft"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="mt-8">
        <BlogPostBody source={post.content} />
      </div>

      <RelatedRail items={related} />
    </article>
  );
}
