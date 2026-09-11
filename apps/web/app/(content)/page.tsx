import type { Metadata } from "next";
import Link from "next/link";

import { HomeHubLink } from "@/components/home/HomeHubLink";
import { Divider } from "@/components/ui/divider";
import { getAllPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sakura Sensei — Japanese Dictionary, Kanji & Grammar",
  description:
    "Free Japanese learning: look up vocabulary and kanji, read grammar guides, practice kana, and study with flashcards and quizzes.",
  path: "/",
});

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <article>
      <header className="border-b border-border pb-8">
        <p className="font-japanese text-jp-24 text-indigo" lang="ja">
          日本語を、一ページずつ。
        </p>
        <h1 className="mt-4 font-display text-32 font-semibold text-ink">
          Learn Japanese, one page at a time
        </h1>
        <p className="mt-4 max-w-reading font-sans text-18 text-ink-soft">
          Look up words, study kanji, read grammar explanations, and drill with
          free tools. Every page is written to stand alone — start wherever you
          landed, then go one level deeper.
        </p>
      </header>

      <section className="mt-10" aria-labelledby="lookup-heading">
        <h2
          id="lookup-heading"
          className="font-display text-24 font-semibold text-ink"
        >
          Look something up
        </h2>
        <ul className="mt-4 divide-y divide-border border border-border bg-paper">
          <HomeHubLink
            href="/dictionary"
            title="Dictionary"
            japanese="辞書"
            description="Vocabulary with readings, meanings, and example sentences"
          />
          <HomeHubLink
            href="/kanji"
            title="Kanji"
            japanese="漢字"
            description="Characters with readings, stroke order, and example words"
          />
          <HomeHubLink
            href="/grammar"
            title="Grammar"
            japanese="文法"
            description="Particles, copula, counters — explained with real examples"
          />
          <HomeHubLink
            href="/search"
            title="Search"
            description="Find a word or kanji across the site"
          />
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="start-heading">
        <h2
          id="start-heading"
          className="font-display text-24 font-semibold text-ink"
        >
          Start from zero
        </h2>
        <ul className="mt-4 divide-y divide-border border border-border bg-paper">
          <HomeHubLink
            href="/learn/hiragana"
            title="Hiragana"
            japanese="ひらがな"
            description="Full chart with readings and example words"
          />
          <HomeHubLink
            href="/learn/katakana"
            title="Katakana"
            japanese="カタカナ"
            description="Loanwords and emphasis — same structure as hiragana"
          />
          <HomeHubLink
            href="/dictionary/jlpt/n5"
            title="JLPT N5 vocabulary"
            description="Beginner word list with links to every entry"
          />
          <HomeHubLink
            href="/grammar/wa-vs-ga"
            title="は vs が"
            japanese="は・が"
            description="The particle pair most learners confuse first"
          />
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="tools-heading">
        <h2
          id="tools-heading"
          className="font-display text-24 font-semibold text-ink"
        >
          Study tools
        </h2>
        <p className="mt-2 font-sans text-14 text-ink-soft">
          Active practice sessions run without ads. Sign in to save decks and
          track progress on your dashboard.
        </p>
        <ul className="mt-4 divide-y divide-border border border-border bg-paper">
          <HomeHubLink
            href="/tools/flashcards"
            title="Flashcards"
            description="Spaced repetition for vocabulary in your decks"
          />
          <HomeHubLink
            href="/tools/quiz"
            title="Quiz"
            description="Meaning, reading, and listening drills by JLPT level"
          />
          <HomeHubLink
            href="/tools/kana-trainer"
            title="Kana trainer"
            description="Recognition and recall for hiragana and katakana"
          />
        </ul>
      </section>

      {recentPosts.length > 0 && (
        <section className="mt-10" aria-labelledby="blog-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="blog-heading"
              className="font-display text-24 font-semibold text-ink"
            >
              From the blog
            </h2>
            <Link
              href="/blog"
              className="shrink-0 font-sans text-14 text-indigo hover:underline"
            >
              All posts
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border border border-border">
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block px-4 py-4 transition-colors hover:bg-sand"
                >
                  <time
                    dateTime={post.date}
                    className="font-sans text-14 text-ink-soft"
                  >
                    {formatDate(post.date)}
                  </time>
                  <p className="mt-1 font-sans text-16 font-medium text-ink">
                    {post.title}
                  </p>
                  <p className="mt-1 font-sans text-14 text-ink-soft line-clamp-2">
                    {post.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Divider className="my-10" />

      <p className="font-sans text-14 text-ink-soft">
        New to the site?{" "}
        <Link href="/learn" className="text-indigo hover:underline">
          See all learning paths
        </Link>{" "}
        or browse the{" "}
        <Link href="/faq" className="text-indigo hover:underline">
          FAQ
        </Link>
        .
      </p>
    </article>
  );
}
