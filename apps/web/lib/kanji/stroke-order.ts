import type { KanjiEntry } from "@/lib/seo/types";

/** Fallback stroke labels when seed data has no strokeOrder array. */
export function getStrokeOrderSteps(entry: KanjiEntry): string[] {
  if (entry.strokeOrder && entry.strokeOrder.length > 0) {
    return entry.strokeOrder;
  }

  const count = entry.strokeCount ?? 1;
  return Array.from({ length: count }, (_, index) => {
    const n = index + 1;
    if (n === 1 && count === 1) {
      return "Single stroke";
    }
    return `Stroke ${n} of ${count}`;
  });
}
