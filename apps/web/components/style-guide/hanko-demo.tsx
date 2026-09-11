"use client";

import { HankoStamp } from "@/components/ui/HankoStamp";
import { Button } from "@/components/ui/button";
import { useHankoStamp } from "@/hooks/use-hanko-stamp";
import { HANKO_TRIGGERS } from "@/lib/hanko";

export function HankoDemo() {
  const { show, trigger, stamp, dismiss } = useHankoStamp();

  return (
    <div className="space-y-4">
      <p className="font-sans text-14 text-ink-soft">
        The hanko stamp is the only showy motion on the site. Scale-and-settle
        by default; plain fade under prefers-reduced-motion.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={() => stamp()}
        >
          Stamp (default)
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => stamp(HANKO_TRIGGERS.SESSION_COMPLETE)}
        >
          Session complete
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => stamp(HANKO_TRIGGERS.STREAK_MILESTONE)}
        >
          Streak milestone
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => stamp(HANKO_TRIGGERS.SRS_MASTERY)}
        >
          SRS mastery
        </Button>
      </div>
      <HankoStamp show={show} trigger={trigger} onDismiss={dismiss} />
    </div>
  );
}
