"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

import { HankoStampHost } from "@/components/hanko/HankoStampHost";
import { Flashcard } from "@/components/tools/Flashcard";
import { Button } from "@/components/ui/button";
import { submitCardReview } from "@/lib/flashcards/actions";
import type { StudyCard, UserDeckSummary } from "@/lib/flashcards/types";
import { HANKO_TRIGGERS, triggerHanko } from "@/lib/hanko";

interface FlashcardStudyProps {
  decks: UserDeckSummary[];
  initialCards: StudyCard[];
  selectedDeckId?: string;
}

export function FlashcardStudy({
  decks,
  initialCards,
  selectedDeckId,
}: FlashcardStudyProps) {
  const [cards, setCards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [masteredCount, setMasteredCount] = useState(0);

  const current = cards[index];
  const complete = cards.length === 0 || index >= cards.length;

  const handleRate = useCallback(
    async (rating: "AGAIN" | "GOOD" | "EASY") => {
      if (!current || submitting) {
        return;
      }

      setSubmitting(true);
      setError(null);

      try {
        const result = await submitCardReview(current.id, rating);
        if (result.newlyMastered) {
          setMasteredCount((count) => count + 1);
          triggerHanko(HANKO_TRIGGERS.SRS_MASTERY);
        }
        if (result.streakMilestone) {
          triggerHanko(HANKO_TRIGGERS.STREAK_MILESTONE);
        }
        setIndex((value) => value + 1);
      } catch (caught) {
        setError(
          caught instanceof Error ? caught.message : "Could not save review.",
        );
      } finally {
        setSubmitting(false);
      }
    },
    [current, submitting],
  );

  if (complete) {
    return (
      <div className="mx-auto max-w-lg px-4 py-8">
        <h1 className="font-display text-32 font-semibold text-ink">
          Session complete
        </h1>
        <p className="mt-3 font-sans text-16 text-ink-soft">
          {initialCards.length === 0
            ? "No cards are due right now. Add words from the dictionary or check back later."
            : `You reviewed ${initialCards.length} card${initialCards.length === 1 ? "" : "s"}.`}
          {masteredCount > 0 &&
            ` ${masteredCount} reached mastery this session.`}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="button" onClick={() => window.location.reload()}>
            Study again
          </Button>
          <Button type="button" variant="ghost" asChild>
            <Link href="/dictionary">Browse dictionary</Link>
          </Button>
        </div>
        <HankoStampHost />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <div className="mb-6 flex items-center justify-between font-sans text-14 text-ink-soft">
        <span>
          Card {index + 1} of {cards.length}
        </span>
        <span>{current.deckName}</span>
      </div>

      {decks.length > 1 && selectedDeckId && (
        <p className="mb-4 font-sans text-14 text-ink-soft">
          Reviewing one deck — switch decks from the tools home when more are
          added.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mb-4 rounded border border-hanko/30 bg-hanko/5 px-3 py-2 font-sans text-14 text-hanko"
        >
          {error}
        </p>
      )}

      <Flashcard
        key={current.id}
        face={current.face}
        onRate={handleRate}
        disabled={submitting}
      />

      <div className="mt-6">
        <Button type="button" variant="ghost" asChild>
          <Link href="/tools">End session</Link>
        </Button>
      </div>

      <HankoStampHost />
    </div>
  );
}
