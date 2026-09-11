/** Calendar-day streak milestones that earn a hanko stamp. */
export const STREAK_HANKO_MILESTONES = [7, 30, 100] as const;

/** UTC calendar date as YYYY-MM-DD. */
export function toUtcDateString(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

/** Whole calendar days from `earlier` to `later` (both YYYY-MM-DD, UTC). */
export function daysBetweenUtc(earlier: string, later: string): number {
  const start = Date.parse(`${earlier}T00:00:00.000Z`);
  const end = Date.parse(`${later}T00:00:00.000Z`);
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

/**
 * Streak is broken when the user was last active two or more calendar days ago.
 * Yesterday still counts — they have until end of today to continue.
 */
export function isStreakBroken(
  lastActive: string | null,
  today: string = toUtcDateString(),
): boolean {
  if (!lastActive) {
    return false;
  }
  return daysBetweenUtc(lastActive, today) > 1;
}

/** Streak shown on the dashboard (may be 0 if the gap broke it). */
export function getDisplayStreak(
  streakCount: number,
  lastActive: string | null,
  today: string = toUtcDateString(),
): number {
  if (!lastActive || streakCount <= 0) {
    return 0;
  }
  if (isStreakBroken(lastActive, today)) {
    return 0;
  }
  return streakCount;
}

export interface StreakUpdate {
  streakCount: number;
  lastActive: string;
  hitMilestone: number | null;
}

/**
 * Apply one day of study activity.
 * - Same day: streak unchanged
 * - Previous day: increment
 * - Gap > 1 day: reset to 1
 * - First activity ever: start at 1
 */
export function computeStreakAfterActivity(
  streakCount: number,
  lastActive: string | null,
  today: string = toUtcDateString(),
): StreakUpdate {
  if (!lastActive) {
    return { streakCount: 1, lastActive: today, hitMilestone: null };
  }

  const gap = daysBetweenUtc(lastActive, today);

  if (gap === 0) {
    return { streakCount, lastActive: today, hitMilestone: null };
  }

  if (gap === 1) {
    const nextCount = streakCount + 1;
    const hitMilestone = STREAK_HANKO_MILESTONES.find((m) => m === nextCount) ?? null;
    return { streakCount: nextCount, lastActive: today, hitMilestone };
  }

  return { streakCount: 1, lastActive: today, hitMilestone: null };
}

/** End of the UTC calendar day as an ISO timestamp (for due-card queries). */
export function endOfUtcDayIso(date: Date = new Date()): string {
  const end = new Date(date);
  end.setUTCHours(23, 59, 59, 999);
  return end.toISOString();
}
