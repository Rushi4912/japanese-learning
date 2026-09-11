import Link from "next/link";

import type { RelatedItem, RelatedItemKind } from "@/lib/content/types";

const KIND_LABELS: Record<RelatedItemKind, string> = {
  vocab: "Dictionary",
  kanji: "Kanji",
  grammar: "Grammar",
  blog: "Blog",
};

interface RelatedRailProps {
  items: RelatedItem[];
  title?: string;
}

export function RelatedRail({ items, title = "Related" }: RelatedRailProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <aside className="mt-10 border-t border-border pt-8">
      <h2 className="font-display text-24 font-semibold text-ink">{title}</h2>
      <ul className="mt-4 divide-y divide-border border border-border rounded bg-sand">
        {items.map((item) => (
          <li key={`${item.kind}-${item.slug}`}>
            <Link
              href={item.href}
              className="flex flex-col gap-1 px-4 py-3 transition-colors hover:bg-paper sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <div className="min-w-0">
                <span className="font-sans text-12 font-medium uppercase tracking-wide text-ink-soft">
                  {KIND_LABELS[item.kind]}
                </span>
                <span
                  className={
                    item.kind === "vocab" || item.kind === "kanji"
                      ? "mt-0.5 block font-japanese text-jp-18 text-ink"
                      : "mt-0.5 block font-sans text-16 text-ink"
                  }
                  lang={
                    item.kind === "vocab" || item.kind === "kanji" ? "ja" : undefined
                  }
                >
                  {item.title}
                </span>
              </div>
              {item.subtitle && (
                <span className="shrink-0 font-sans text-14 text-ink-soft sm:max-w-[50%] sm:text-right">
                  {item.subtitle}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
