/** SM-2 review quality (0 = complete blackout … 5 = perfect recall). */
export type ReviewQuality = 0 | 1 | 2 | 3 | 4 | 5;

/** UI buttons map to these fixed qualities. */
export const UI_REVIEW_QUALITY = {
  AGAIN: 2,
  GOOD: 4,
  EASY: 5,
} as const satisfies Record<string, ReviewQuality>;

export interface SrsState {
  easeFactor: number;
  intervalDays: number;
  repetition: number;
}

export interface SrsReviewResult extends SrsState {
  nextReviewAt: Date;
  /** Card meets the mastery threshold after this review. */
  mastered: boolean;
  /** Card crossed into mastery on this review (was below, now meets). */
  newlyMastered: boolean;
}

/** Default SM-2 starting ease. */
export const DEFAULT_EASE_FACTOR = 2.5;

/** Both thresholds must be met to count as mastered. */
export const MASTERY_MIN_REPETITION = 5;
export const MASTERY_MIN_INTERVAL_DAYS = 21;

export function isMastered(repetition: number, intervalDays: number): boolean {
  return (
    repetition >= MASTERY_MIN_REPETITION &&
    intervalDays >= MASTERY_MIN_INTERVAL_DAYS
  );
}

/**
 * Apply one SM-2 review step.
 *
 * Rules (exact):
 * - If q < 3: repetition → 0, intervalDays → 1
 * - Else: intervalDays → 1 (rep 0), 6 (rep 1), or round(intervalDays * easeFactor);
 *   then increment repetition
 * - easeFactor → max(1.3, easeFactor + (0.1 - (5-q) * (0.08 + (5-q) * 0.02)))
 * - nextReviewAt → reviewedAt + intervalDays
 */
export function applySm2Review(
  state: SrsState,
  quality: ReviewQuality,
  reviewedAt: Date = new Date(),
): SrsReviewResult {
  if (quality < 0 || quality > 5) {
    throw new RangeError("Review quality must be between 0 and 5.");
  }

  const wasMastered = isMastered(state.repetition, state.intervalDays);

  let easeFactor = state.easeFactor;
  let intervalDays = state.intervalDays;
  let repetition = state.repetition;

  if (quality < 3) {
    repetition = 0;
    intervalDays = 1;
  } else {
    if (repetition === 0) {
      intervalDays = 1;
    } else if (repetition === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetition += 1;
  }

  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
  );

  const nextReviewAt = new Date(reviewedAt);
  nextReviewAt.setDate(nextReviewAt.getDate() + intervalDays);

  const mastered = isMastered(repetition, intervalDays);

  return {
    easeFactor,
    intervalDays,
    repetition,
    nextReviewAt,
    mastered,
    newlyMastered: !wasMastered && mastered,
  };
}
