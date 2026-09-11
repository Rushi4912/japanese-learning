import Link from "next/link";

import { AdSlot } from "@/components/layout/AdSlot";
import { Button } from "@/components/ui/button";

interface KanaTrainerResultsProps {
  correct: number;
  total: number;
  onPracticeAgain: () => void;
}

/**
 * Post-session results only — AdSlot is allowed here, not during the active drill.
 */
export function KanaTrainerResults({
  correct,
  total,
  onPracticeAgain,
}: KanaTrainerResultsProps) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="font-display text-32 font-semibold text-ink">
        Session complete
      </h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        You got {correct} of {total} correct ({percent}%).
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={onPracticeAgain}>
          Practice again
        </Button>
        <Button type="button" variant="secondary" asChild>
          <Link href="/tools">All tools</Link>
        </Button>
      </div>

      <div className="mt-10">
        <AdSlot placement="tool-results" />
      </div>
    </div>
  );
}
