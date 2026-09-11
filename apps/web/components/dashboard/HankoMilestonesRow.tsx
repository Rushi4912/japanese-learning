import { HANKO_TRIGGER_LABELS, type HankoTrigger } from "@/lib/hanko/types";
import type { HankoMilestoneItem } from "@/lib/dashboard/types";

const TRIGGER_DESCRIPTION: Record<HankoTrigger, string> = {
  "session-complete": "Session complete",
  "streak-milestone": "Streak milestone",
  "srs-mastery": "Card mastered",
};

function formatEarnedAt(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

interface HankoMilestonesRowProps {
  milestones: HankoMilestoneItem[];
}

export function HankoMilestonesRow({ milestones }: HankoMilestonesRowProps) {
  if (milestones.length === 0) {
    return (
      <p className="font-sans text-14 text-ink-soft">
        Stamps appear here when you finish sessions, master cards, or hit streak
        milestones.
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {milestones.map((item) => (
        <li
          key={item.id}
          className="flex items-center gap-2 rounded border border-border bg-sand px-3 py-2"
          title={TRIGGER_DESCRIPTION[item.trigger]}
        >
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-hanko/50 font-japanese text-jp-18 text-hanko"
            aria-hidden
          >
            {HANKO_TRIGGER_LABELS[item.trigger]}
          </span>
          <span className="font-sans text-14 text-ink-soft">
            {formatEarnedAt(item.earnedAt)}
          </span>
        </li>
      ))}
    </ul>
  );
}
