"use server";

import { revalidatePath } from "next/cache";

import {
  getDeckCardById,
  getOrCreateDefaultDeck,
  getVocabIdBySlug,
} from "@/lib/flashcards/db";
import type { SubmitReviewResult, UiReviewRating } from "@/lib/flashcards/types";
import { ratingToQuality } from "@/lib/flashcards/types";
import { recordStudyActivity } from "@/lib/dashboard/actions";
import { applySm2Review, DEFAULT_EASE_FACTOR } from "@/lib/srs";
import { createClient } from "@/lib/supabase/server";

export async function submitCardReview(
  cardId: string,
  rating: UiReviewRating,
): Promise<SubmitReviewResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Sign in to review cards.");
  }

  const card = await getDeckCardById(supabase, user.id, cardId);
  if (!card) {
    throw new Error("Card not found.");
  }

  const quality = ratingToQuality(rating);
  const result = applySm2Review(
    {
      easeFactor: card.ease_factor,
      intervalDays: card.interval_days,
      repetition: card.repetition,
    },
    quality,
  );

  const { error } = await supabase
    .from("deck_cards")
    .update({
      ease_factor: result.easeFactor,
      interval_days: result.intervalDays,
      repetition: result.repetition,
      next_review_at: result.nextReviewAt.toISOString(),
    })
    .eq("id", cardId)
    .eq("user_id", user.id);

  if (error) {
    throw error;
  }

  const activity = await recordStudyActivity();

  revalidatePath("/tools/flashcards");

  return {
    newlyMastered: result.newlyMastered,
    nextReviewAt: result.nextReviewAt.toISOString(),
    streakMilestone: activity.streakMilestone,
  };
}

export async function addVocabToDeck(slug: string): Promise<{ deckId: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Sign in to save words to a deck.");
  }

  const vocabId = await getVocabIdBySlug(supabase, slug);
  if (!vocabId) {
    throw new Error("Word not found in the dictionary.");
  }

  const deckId = await getOrCreateDefaultDeck(supabase, user.id);
  const now = new Date().toISOString();

  const { data: existing } = await supabase
    .from("deck_cards")
    .select("id")
    .eq("deck_id", deckId)
    .eq("vocab_id", vocabId)
    .maybeSingle();

  if (!existing) {
    const { error } = await supabase.from("deck_cards").insert({
      deck_id: deckId,
      user_id: user.id,
      vocab_id: vocabId,
      ease_factor: DEFAULT_EASE_FACTOR,
      interval_days: 0,
      repetition: 0,
      next_review_at: now,
    });

    if (error) {
      throw error;
    }
  }

  revalidatePath("/tools/flashcards");

  return { deckId };
}
