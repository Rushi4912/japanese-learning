import { emitHankoTrigger } from "./events";
import { HANKO_TRIGGERS } from "./types";

/**
 * Integration points — call these when the corresponding feature ships.
 *
 * @example Kana trainer / lesson session complete screen
 * ```ts
 * import { onSessionComplete } from "@/lib/hanko/integrations";
 * onSessionComplete();
 * ```
 */
export function onSessionComplete(): void {
  emitHankoTrigger(HANKO_TRIGGERS.SESSION_COMPLETE);
}

/** @example Streak counter hits a milestone (7, 30, 100 days, etc.) */
export function onStreakMilestone(): void {
  emitHankoTrigger(HANKO_TRIGGERS.STREAK_MILESTONE);
}

/** @example SRS card graduates to mastered / burned state */
export function onSrsMastery(): void {
  emitHankoTrigger(HANKO_TRIGGERS.SRS_MASTERY);
}
