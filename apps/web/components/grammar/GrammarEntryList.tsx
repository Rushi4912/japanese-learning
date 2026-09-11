import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { GrammarPostMeta } from "@/lib/grammar/types";

interface GrammarEntryListProps {
  entries: GrammarPostMeta[];
  id?: string;
  title?: string;
}

export function GrammarEntryList({ entries, id, title }: GrammarEntryListProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <section id={id} className="scroll-mt-8">
      {title && (
        <h2 className="font-display text-18 font-semibold text-ink">{title}</h2>
      )}
      <ul className={title ? "mt-4 space-y-3" : "space-y-3"}>
        {entries.map((entry) => (
          <li key={entry.slug}>
            <Link
              href={`/grammar/${entry.slug}`}
              className="block rounded border border-border bg-sand px-4 py-3 transition-colors hover:border-indigo/30"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-sans text-16 font-medium text-ink">
                  {entry.title}
                </span>
                {entry.jlptLevel && <Badge level={entry.jlptLevel} />}
              </div>
              <p className="mt-1 font-sans text-14 text-ink-soft">
                {entry.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
