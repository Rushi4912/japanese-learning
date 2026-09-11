import Link from "next/link";

import { Divider } from "@/components/ui/divider";
import { getAllPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog | Sakura Sensei",
  description:
    "Study tips, phrase guides, and JLPT preparation from Sakura Sensei.",
  path: "/blog",
});

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <article>
      <h1 className="font-display text-32 font-semibold text-ink">Blog</h1>
      <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
        Practical Japanese — phrases, study habits, and grammar explained in
        plain language.
      </p>

      {posts.length === 0 ? (
        <p className="mt-10 font-sans text-16 text-ink-soft">
          New articles are on the way.
        </p>
      ) : (
        <ul className="mt-10">
          {posts.map((post, index) => (
            <li key={post.slug}>
              <article className="py-8 first:pt-0">
                <time
                  dateTime={post.date}
                  className="font-sans text-14 text-ink-soft"
                >
                  {formatDate(post.date)}
                </time>
                <h2 className="mt-2 font-display text-24 font-semibold text-ink">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-indigo"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
                  {post.description}
                </p>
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
              </article>
              {index < posts.length - 1 && <Divider spacing="none" />}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
