"use client";

import { useState } from "react";

import { QuizResults } from "@/components/quiz/QuizResults";
import { QuizSession } from "@/components/quiz/QuizSession";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { JLPT_LEVELS, type JlptLevel } from "@/components/ui/badge";
import { saveQuizAttempt } from "@/lib/quiz/actions";
import type {
  GenerateQuizResponse,
  QuizMode,
  QuizSource,
} from "@/lib/quiz/types";
import { cn } from "@/lib/utils";

type Phase = "setup" | "quiz" | "results";

const QUESTION_COUNTS = [10, 15, 20] as const;

const MODE_OPTIONS: { value: QuizMode; label: string }[] = [
  { value: "vocab-meaning", label: "Vocabulary — match the meaning" },
  { value: "kanji-reading", label: "Kanji — match the reading" },
  { value: "listening", label: "Listening — identify the word" },
];

interface QuizToolProps {
  isAuthenticated: boolean;
}

export function QuizTool({ isAuthenticated }: QuizToolProps) {
  const [phase, setPhase] = useState<Phase>("setup");
  const [source, setSource] = useState<QuizSource>("jlpt");
  const [jlptLevel, setJlptLevel] = useState<JlptLevel>("N5");
  const [mode, setMode] = useState<QuizMode>("vocab-meaning");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<GenerateQuizResponse | null>(null);
  const [correct, setCorrect] = useState(0);
  const [saved, setSaved] = useState(false);

  const startQuiz = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          mode,
          jlptLevel: source === "jlpt" ? jlptLevel : undefined,
          count: questionCount,
        }),
      });

      const payload = (await response.json()) as
        | GenerateQuizResponse
        | { error?: string };

      if (!response.ok) {
        throw new Error(
          "error" in payload && payload.error
            ? payload.error
            : "Could not start quiz.",
        );
      }

      setQuiz(payload as GenerateQuizResponse);
      setPhase("quiz");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not start quiz.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (correctCount: number) => {
    if (!quiz) {
      return;
    }

    setCorrect(correctCount);
    setPhase("results");

    try {
      const result = await saveQuizAttempt({
        quizType: quiz.quizType,
        score: correctCount,
        total: quiz.questions.length,
        details: {
          mode,
          source,
          jlptLevel: source === "jlpt" ? jlptLevel : null,
        },
      });
      setSaved(result.saved);
    } catch {
      setSaved(false);
    }
  };

  const reset = () => {
    setQuiz(null);
    setCorrect(0);
    setSaved(false);
    setPhase("setup");
    setError(null);
  };

  if (phase === "results" && quiz) {
    return (
      <QuizResults
        correct={correct}
        total={quiz.questions.length}
        saved={saved}
        onTryAgain={reset}
      />
    );
  }

  if (phase === "quiz" && quiz) {
    return (
      <QuizSession
        questions={quiz.questions}
        onComplete={handleComplete}
        onExit={reset}
      />
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="font-display text-32 font-semibold text-ink">Quiz</h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        Multiple-choice drills by JLPT level or from your due deck. No ads
        during the quiz — only on the results screen.
      </p>

      <form
        className="mt-8 space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          void startQuiz();
        }}
      >
        <fieldset className="space-y-3">
          <legend className="font-sans text-14 font-medium text-ink">
            Content source
          </legend>
          <div className="flex flex-col gap-2">
            {(
              [
                { value: "jlpt" as QuizSource, label: "JLPT level" },
                {
                  value: "deck" as QuizSource,
                  label: "My deck (due & weak cards)",
                },
              ] as const
            ).map(({ value, label }) => (
              <label
                key={value}
                className={cn(
                  "cursor-pointer rounded border px-3 py-2 font-sans text-14",
                  source === value
                    ? "border-indigo bg-indigo/10 text-indigo"
                    : "border-border text-ink-soft",
                  value === "deck" && !isAuthenticated && "opacity-50",
                )}
              >
                <input
                  type="radio"
                  name="source"
                  value={value}
                  checked={source === value}
                  disabled={value === "deck" && !isAuthenticated}
                  onChange={() => setSource(value)}
                  className="sr-only"
                />
                {label}
                {value === "deck" && !isAuthenticated && (
                  <span className="text-ink-soft"> — sign in required</span>
                )}
              </label>
            ))}
          </div>
        </fieldset>

        {source === "jlpt" && (
          <div className="space-y-2">
            <Label htmlFor="jlpt-level">JLPT level</Label>
            <select
              id="jlpt-level"
              value={jlptLevel}
              onChange={(event) =>
                setJlptLevel(event.target.value as JlptLevel)
              }
              className="h-10 w-full rounded border border-border bg-paper px-3 font-sans text-16 text-ink"
            >
              {JLPT_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        )}

        <fieldset className="space-y-3">
          <legend className="font-sans text-14 font-medium text-ink">
            Quiz mode
          </legend>
          <div className="flex flex-col gap-2">
            {MODE_OPTIONS.map(({ value, label }) => (
              <label
                key={value}
                className={cn(
                  "cursor-pointer rounded border px-3 py-2 font-sans text-14",
                  mode === value
                    ? "border-indigo bg-indigo/10 text-indigo"
                    : "border-border text-ink-soft",
                )}
              >
                <input
                  type="radio"
                  name="mode"
                  value={value}
                  checked={mode === value}
                  onChange={() => setMode(value)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="question-count">Questions</Label>
          <select
            id="question-count"
            value={questionCount}
            onChange={(event) => setQuestionCount(Number(event.target.value))}
            className="h-10 w-full rounded border border-border bg-paper px-3 font-sans text-16 text-ink"
          >
            {QUESTION_COUNTS.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p role="alert" className="font-sans text-14 text-hanko">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Building quiz…" : "Start quiz"}
        </Button>
      </form>
    </div>
  );
}
