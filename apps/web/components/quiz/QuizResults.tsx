import Link from "next/link";

import { AdSlot } from "@/components/layout/AdSlot";
import { Button } from "@/components/ui/button";

interface QuizResultsProps {
  correct: number;
  total: number;
  saved: boolean;
  onTryAgain: () => void;
}

export function QuizResults({
  correct,
  total,
  saved,
  onTryAgain,
}: QuizResultsProps) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="font-display text-32 font-semibold text-ink">Results</h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        You got {correct} of {total} correct ({percent}%).
      </p>
      {!saved && (
        <p className="mt-2 font-sans text-14 text-ink-soft">
          Sign in to save scores to your dashboard.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={onTryAgain}>
          Try again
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
