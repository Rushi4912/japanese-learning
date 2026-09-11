import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { RelatedRail } from "@/components/content/RelatedRail";
import { GrammarPostBody } from "@/components/grammar/GrammarPostBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { getRelatedForGrammar, grammarBreadcrumbs } from "@/lib/content";
import {
  getAllGrammarSlugs,
  getGrammarBySlug,
  toGrammarPoint,
} from "@/lib/grammar";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildGrammarPageMetadata,
} from "@/lib/seo";

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllGrammarSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getGrammarBySlug(slug);
  if (!post) {
    return {};
  }

  return buildGrammarPageMetadata(toGrammarPoint(post));
}

export default async function GrammarEntryPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getGrammarBySlug(slug);
  if (!post) {
    notFound();
  }

  const point = toGrammarPoint(post);
  const breadcrumbs = grammarBreadcrumbs(post);
  const related = getRelatedForGrammar(post);

  const jsonLd = [
    buildArticleSchema(point),
    buildBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <article>
      <JsonLd schema={jsonLd} />

      <Breadcrumbs segments={breadcrumbs} />

      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-32 font-semibold text-ink">
            {post.title}
          </h1>
          {post.jlptLevel && <Badge level={post.jlptLevel} />}
        </div>
        {post.titleReading && (
          <p className="mt-2 font-sans text-16 text-ink-soft">
            {post.titleReading}
          </p>
        )}
        <p className="mt-4 max-w-reading font-sans text-16 text-ink-soft">
          {post.description}
        </p>
      </header>

      <div className="mt-8">
        <GrammarPostBody source={post.content} />
      </div>

      <RelatedRail items={related} />
    </article>
  );
}
