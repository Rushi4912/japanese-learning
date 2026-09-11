"use client";

import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { FlashcardFace, UiReviewRating } from "@/lib/flashcards/types";
import { cn } from "@/lib/utils";

interface FlashcardProps {
  face: FlashcardFace;
  onRate: (rating: UiReviewRating) => void;
  disabled?: boolean;
}

export function Flashcard({ face, onRate, disabled = false }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const handleFlip = useCallback(() => {
    if (disabled || flipped) {
      return;
    }
    setFlipped(true);
  }, [disabled, flipped]);

  const handleRate = useCallback(
    (rating: UiReviewRating) => {
      if (disabled || !flipped) {
        return;
      }
      onRate(rating);
      setFlipped(false);
    },
    [disabled, flipped, onRate],
  );

  const faceContent = (
    <div className="flex min-h-56 flex-col items-center justify-center p-6">
      <p className="font-sans text-14 text-ink-soft">Word</p>
      <p className="mt-4 font-japanese text-jp-48 text-ink" lang="ja">
        {face.word}
      </p>
      {!flipped && (
        <p className="mt-6 font-sans text-14 text-ink-soft">
          Tap to reveal answer
        </p>
      )}
    </div>
  );

  const backContent = (
    <div className="flex min-h-56 flex-col justify-center p-6">
      <p className="font-japanese text-jp-32 text-ink" lang="ja">
        {face.word}
      </p>
      {face.reading && (
        <p className="mt-2 font-japanese text-jp-18 text-indigo" lang="ja">
          {face.reading}
        </p>
      )}
      <p className="mt-4 font-sans text-18 text-ink">{face.meaning}</p>
      {face.example && (
        <blockquote className="mt-4 border-l-2 border-indigo/30 pl-3">
          <p className="font-japanese text-jp-16 text-ink" lang="ja">
            {face.example.japanese}
          </p>
          {face.example.reading && (
            <p className="mt-1 font-japanese text-jp-14 text-ink-soft" lang="ja">
              {face.example.reading}
            </p>
          )}
          <p className="mt-1 font-sans text-14 text-ink-soft">
            {face.example.english}
          </p>
        </blockquote>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={handleFlip}
        disabled={disabled || flipped}
        aria-pressed={flipped}
        className={cn(
          "w-full border border-border bg-paper text-left",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo",
          !flipped && !disabled && "cursor-pointer",
        )}
      >
        {reducedMotion ? (
          flipped ? backContent : faceContent
        ) : (
          <div className="min-h-56 [perspective:1000px]">
            <div
              className={cn(
                "relative min-h-56 transition-transform duration-300",
                flipped && "[transform:rotateY(180deg)]",
              )}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="absolute inset-0"
                style={{ backfaceVisibility: "hidden" }}
              >
                {faceContent}
              </div>
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                {backContent}
              </div>
            </div>
          </div>
        )}
      </button>

      {flipped && (
        <div
          className="grid grid-cols-3 gap-2"
          role="group"
          aria-label="Rate your recall"
        >
          <Button
            type="button"
            variant="secondary"
            disabled={disabled}
            onClick={() => handleRate("AGAIN")}
            className="border-hanko/40 text-hanko hover:bg-hanko/8"
          >
            Again
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={disabled}
            onClick={() => handleRate("GOOD")}
          >
            Good
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={disabled}
            onClick={() => handleRate("EASY")}
          >
            Easy
          </Button>
        </div>
      )}
    </div>
  );
}
