import Link from "next/link";

export default function LearnPage() {
  return (
    <article>
      <h1 className="font-display text-32 font-semibold text-ink">
        Learn Japanese
      </h1>
      <p className="mt-4 max-w-reading font-sans text-16 text-ink-soft">
        Structured paths from hiragana through JLPT N1. Start with the basics or
        jump to your level.
      </p>
      <ul className="mt-8 space-y-3 font-sans text-16">
        <li>
          <Link href="/learn/hiragana" className="text-indigo hover:underline">
            Hiragana chart
          </Link>
        </li>
        <li>
          <Link href="/learn/katakana" className="text-indigo hover:underline">
            Katakana chart
          </Link>
        </li>
        <li>
          <Link href="/learn/guides" className="text-indigo hover:underline">
            Study guides
          </Link>
        </li>
      </ul>
    </article>
  );
}
