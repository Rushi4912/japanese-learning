import type { KanjiEntry } from "@/lib/seo/types";
import { getStrokeOrderSteps } from "@/lib/kanji/stroke-order";

interface KanjiStrokeOrderProps {
  entry: KanjiEntry;
}

export function KanjiStrokeOrder({ entry }: KanjiStrokeOrderProps) {
  const steps = getStrokeOrderSteps(entry);
  const count = entry.strokeCount ?? steps.length;

  return (
    <section>
      <h2 className="font-display text-18 font-semibold text-ink">
        Stroke order
      </h2>
      <p className="mt-2 font-sans text-14 text-ink-soft">
        Self-hosted animated SVG stroke diagrams are a fast-follow — not a launch
        blocker. Below is the stroke sequence ({count} stroke
        {count === 1 ? "" : "s"}).
      </p>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <div
          className="flex shrink-0 items-center justify-center rounded border border-border bg-sand px-8 py-6"
          aria-hidden
        >
          <span className="font-japanese text-jp-48 text-ink/25" lang="ja">
            {entry.character}
          </span>
        </div>

        <ol className="flex-1 space-y-2">
          {steps.map((step, index) => (
            <li
              key={index}
              className="flex gap-3 rounded border border-border bg-paper px-4 py-3"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo/12 font-sans text-14 font-medium text-indigo"
                aria-hidden
              >
                {index + 1}
              </span>
              <span className="font-sans text-16 text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div
        className="mt-4 grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${Math.min(count, 8)}, minmax(0, 1fr))`,
        }}
        aria-hidden
      >
        {steps.map((_, index) => (
          <div
            key={index}
            className="flex aspect-square items-center justify-center rounded border border-dashed border-indigo/30 bg-sand/50"
          >
            <span className="font-sans text-14 font-medium text-indigo">
              {index + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
