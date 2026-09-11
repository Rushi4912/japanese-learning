"use client";

import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { QuizQuestion } from "@/lib/quiz/types";
import { focusRing } from "@/lib/ui";
import { cn } from "@/lib/utils";

interface QuizSessionProps {
  questions: QuizQuestion[];
  onComplete: (correct: number) => void;
  onExit: () => void;
}

const MODE_LABELS: Record<QuizQuestion["mode"], string> = {
  "vocab-meaning": "What does this word mean?",
  "kanji-reading": "What is the reading?",
  listening: "What word did you hear?",
};

export function QuizSession({
  questions,
  onComplete,
  onExit,
}: QuizSessionProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showingFeedback, setShowingFeedback] = useState(false);

  const question = questions[index];
  const progress = index + 1;
  const total = questions.length;

  const playAudio = async () => {
    if (!question.audioUrl || !audioRef.current) {
      return;
    }
    try {
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } catch {
      // Audio may be missing in dev — quiz still works visually.
    }
  };

  const handleSelect = (optionIndex: number) => {
    if (showingFeedback) {
      return;
    }

    setSelectedIndex(optionIndex);
    setShowingFeedback(true);

    if (optionIndex === question.correctIndex) {
      setCorrectCount((count) => count + 1);
    }
  };

  const handleContinue = () => {
    if (progress >= total) {
      onComplete(correctCount);
      return;
    }

    setIndex((value) => value + 1);
    setSelectedIndex(null);
    setShowingFeedback(false);
  };

  const isCorrect = selectedIndex === question.correctIndex;

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <div className="mb-6 flex items-center justify-between font-sans text-14 text-ink-soft">
        <span>
          Question {progress} of {total}
        </span>
        <span>{correctCount} correct so far</span>
      </div>

      <div className="border border-border bg-paper p-6">
        <p className="font-sans text-14 text-ink-soft">
          {MODE_LABELS[question.mode]}
        </p>

        {question.mode === "listening" ? (
          <div className="mt-6 flex flex-col items-center gap-4">
            {question.audioUrl && (
              <audio ref={audioRef} src={question.audioUrl} preload="auto" />
            )}
            <button
              type="button"
              onClick={playAudio}
              className={cn(
                "inline-flex items-center gap-2 rounded border border-indigo bg-indigo px-4 py-2.5 font-sans text-14 font-medium text-paper transition-colors hover:bg-indigo-deep",
                focusRing,
              )}
            >
              <Volume2 className="h-4 w-4" aria-hidden />
              Play audio
            </button>
          </div>
        ) : (
          <div className="mt-6 flex min-h-24 flex-col items-center justify-center text-center">
            <p className="font-japanese text-jp-48 text-ink" lang="ja">
              {question.prompt}
            </p>
            {question.promptReading && question.mode === "vocab-meaning" && (
              <p className="mt-2 font-japanese text-jp-18 text-indigo" lang="ja">
                {question.promptReading}
              </p>
            )}
          </div>
        )}

        <div className="mt-6 grid gap-2">
          {question.options.map((option, optionIndex) => {
            const isSelected = selectedIndex === optionIndex;
            const isCorrectOption = optionIndex === question.correctIndex;

            let stateClass = "border-border bg-sand hover:bg-paper";
            if (showingFeedback && isCorrectOption) {
              stateClass = "border-success bg-success/10 text-success";
            } else if (showingFeedback && isSelected && !isCorrectOption) {
              stateClass = "border-error bg-error/10 text-error";
            }

            return (
              <button
                key={option}
                type="button"
                disabled={showingFeedback}
                onClick={() => handleSelect(optionIndex)}
                className={cn(
                  "rounded border px-4 py-3 text-left font-sans text-16 transition-colors",
                  question.mode !== "vocab-meaning" && "font-japanese text-jp-18",
                  focusRing,
                  stateClass,
                )}
                lang={
                  question.mode === "vocab-meaning" ? undefined : "ja"
                }
              >
                {option}
              </button>
            );
          })}
        </div>

        {showingFeedback && (
          <div className="mt-6">
            <p
              className={cn(
                "font-sans text-16 font-medium",
                isCorrect ? "text-success" : "text-error",
              )}
            >
              {isCorrect ? "Correct" : "Incorrect"}
              {!isCorrect && (
                <span className="font-normal text-ink-soft">
                  {" "}
                  — answer: {question.options[question.correctIndex]}
                </span>
              )}
            </p>
            <Button type="button" className="mt-4 w-full" onClick={handleContinue}>
              {progress >= total ? "See results" : "Continue"}
            </Button>
          </div>
        )}
      </div>

      <div className="mt-4">
        <Button type="button" variant="ghost" onClick={onExit}>
          End quiz
        </Button>
      </div>
    </div>
  );
}
