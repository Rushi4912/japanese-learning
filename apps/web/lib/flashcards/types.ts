import type { ExampleSentence } from "@/lib/seo/types";
import { UI_REVIEW_QUALITY, type ReviewQuality } from "@/lib/srs";

export interface FlashcardFace {
  /** Primary prompt — Japanese word or kanji. */
  word: string;
  reading?: string;
  meaning: string;
  example?: ExampleSentence;
}

export interface StudyCard {
  id: string;
  deckId: string;
  deckName: string;
  easeFactor: number;
  intervalDays: number;
  repetition: number;
  face: FlashcardFace;
}

export interface UserDeckSummary {
  id: string;
  name: string;
  dueCount: number;
}

export interface SubmitReviewResult {
  newlyMastered: boolean;
  nextReviewAt: string;
  streakMilestone: boolean;
}

export type UiReviewRating = keyof typeof UI_REVIEW_QUALITY;

export interface SubmitReviewPayload {
  cardId: string;
  rating: UiReviewRating;
}

export function ratingToQuality(rating: UiReviewRating): ReviewQuality {
  return UI_REVIEW_QUALITY[rating];
}
