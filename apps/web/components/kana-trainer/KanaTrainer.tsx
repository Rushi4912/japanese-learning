"use client";

import { useMemo, useState } from "react";

import { HankoStampHost } from "@/components/hanko/HankoStampHost";
import { KanaTrainerResults } from "@/components/kana-trainer/KanaTrainerResults";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ROW_LABELS } from "@/lib/kana";
import { HANKO_TRIGGERS, triggerHanko } from "@/lib/hanko";
import { recordStudyActivity } from "@/lib/dashboard/actions";
import {
  advanceSession,
  buildTrainerPool,
  createTrainerSession,
  getSelectableRows,
  isSessionComplete,
  submitAnswer,
  type DrillMode,
  type TrainerConfig,
  type TrainerPhase,
  type TrainerScope,
  type TrainerSessionState,
} from "@/lib/kana-trainer";
import { cn } from "@/lib/utils";

const QUESTION_COUNTS = [10, 20, 30] as const;

const DEFAULT_CONFIG: TrainerConfig = {
  script: "hiragana",
  modes: ["recognition", "recall"],
  scope: "all",
  selectedRows: [],
  questionCount: 10,
};

export function KanaTrainer() {
  const [phase, setPhase] = useState<TrainerPhase>("setup");
  const [config, setConfig] = useState<TrainerConfig>(DEFAULT_CONFIG);
  const [session, setSession] = useState<TrainerSessionState | null>(null);
  const [setupError, setSetupError] = useState<string | null>(null);

  const poolSize = useMemo(() => buildTrainerPool(config).length, [config]);

  const startSession = () => {
    if (config.scope === "rows" && config.selectedRows.length === 0) {
      setSetupError("Select at least one row to practice.");
      return;
    }

    const next = createTrainerSession(config);
    if (!next) {
      setSetupError(
        "Need at least 4 characters in this scope. Try a wider selection.",
      );
      return;
    }
    setSetupError(null);
    setSession(next);
    setPhase("drill");
  };

  const handleAnswer = (selected: string) => {
    if (!session || session.showingFeedback) {
      return;
    }
    setSession(submitAnswer(session, selected));
  };

  const handleContinue = () => {
    if (!session) {
      return;
    }
    const advanced = advanceSession(session);
    if (isSessionComplete(advanced)) {
      setSession(advanced);
      setPhase("complete");
      triggerHanko(HANKO_TRIGGERS.SESSION_COMPLETE);
      void recordStudyActivity().then((result) => {
        if (result.streakMilestone) {
          triggerHanko(HANKO_TRIGGERS.STREAK_MILESTONE);
        }
      });
      return;
    }
    setSession(advanced);
  };

  const reset = () => {
    setSession(null);
    setPhase("setup");
    setSetupError(null);
  };

  if (phase === "complete" && session) {
    return (
      <>
        <KanaTrainerResults
          correct={session.correct}
          total={session.questions.length}
          onPracticeAgain={reset}
        />
        <HankoStampHost />
      </>
    );
  }

  if (phase === "drill" && session && !isSessionComplete(session)) {
    const question = session.questions[session.currentIndex];
    const progress = session.currentIndex + 1;
    const total = session.questions.length;

    return (
      <div className="mx-auto max-w-lg px-4 py-6">
        <div className="mb-6 flex items-center justify-between font-sans text-14 text-ink-soft">
          <span>
            Question {progress} of {total}
          </span>
          <span>
            {session.correct} correct · {session.incorrect} incorrect
          </span>
        </div>

        <div className="border border-border bg-paper p-6">
          <p className="font-sans text-14 text-ink-soft">
            {question.mode === "recognition"
              ? "What is the romaji reading?"
              : "Which kana matches this romaji?"}
          </p>

          <div className="mt-6 flex min-h-32 items-center justify-center">
            {question.mode === "recognition" ? (
              <p className="font-japanese text-jp-48 text-ink" lang="ja">
                {question.entry.character}
              </p>
            ) : (
              <p className="font-sans text-32 font-medium text-indigo">
                {question.entry.romaji}
              </p>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {question.options.map((option) => {
              const isSelected =
                session.showingFeedback &&
                session.answers[session.answers.length - 1]?.selected ===
                  option;
              const isCorrectOption = option === question.correctAnswer;

              let stateClass = "border-border bg-sand hover:bg-paper";
              if (session.showingFeedback && isCorrectOption) {
                stateClass = "border-success bg-success/10 text-success";
              } else if (
                session.showingFeedback &&
                isSelected &&
                !isCorrectOption
              ) {
                stateClass = "border-error bg-error/10 text-error";
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={session.showingFeedback}
                  onClick={() => handleAnswer(option)}
                  className={cn(
                    "rounded border px-3 py-4 font-sans text-16 transition-colors",
                    question.mode === "recall" && "font-japanese text-jp-24",
                    stateClass,
                  )}
                  lang={question.mode === "recall" ? "ja" : undefined}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {session.showingFeedback && (
            <div className="mt-6">
              <p
                className={cn(
                  "font-sans text-16 font-medium",
                  session.lastAnswerCorrect ? "text-success" : "text-error",
                )}
              >
                {session.lastAnswerCorrect ? "Correct" : "Incorrect"}
                {!session.lastAnswerCorrect && (
                  <span className="font-normal text-ink-soft">
                    {" "}
                    — answer: {question.correctAnswer}
                  </span>
                )}
              </p>
              <Button
                type="button"
                className="mt-4 w-full"
                onClick={handleContinue}
              >
                {progress === total ? "See results" : "Continue"}
              </Button>
            </div>
          )}
        </div>

        <div className="mt-4">
          <Button type="button" variant="ghost" onClick={reset}>
            End session
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="font-display text-32 font-semibold text-ink">
        Kana trainer
      </h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        Drill hiragana and katakana recognition and recall. No ads during
        practice.
      </p>

      <form
        className="mt-8 space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          startSession();
        }}
      >
        <fieldset className="space-y-3">
          <legend className="font-sans text-14 font-medium text-ink">
            Script
          </legend>
          <div className="flex flex-wrap gap-2">
            {(["hiragana", "katakana", "both"] as const).map((value) => (
              <label
                key={value}
                className={cn(
                  "cursor-pointer rounded border px-3 py-2 font-sans text-14 capitalize",
                  config.script === value
                    ? "border-indigo bg-indigo/10 text-indigo"
                    : "border-border text-ink-soft",
                )}
              >
                <input
                  type="radio"
                  name="script"
                  value={value}
                  checked={config.script === value}
                  onChange={() => setConfig({ ...config, script: value })}
                  className="sr-only"
                />
                {value}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-sans text-14 font-medium text-ink">
            Drill mode
          </legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "recognition" as DrillMode, label: "Recognition (kana → romaji)" },
                { value: "recall" as DrillMode, label: "Recall (romaji → kana)" },
              ] as const
            ).map(({ value, label }) => {
              const checked = config.modes.includes(value);
              return (
                <label
                  key={value}
                  className={cn(
                    "cursor-pointer rounded border px-3 py-2 font-sans text-14",
                    checked
                      ? "border-indigo bg-indigo/10 text-indigo"
                      : "border-border text-ink-soft",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const modes = checked
                        ? config.modes.filter((m) => m !== value)
                        : [...config.modes, value];
                      setConfig({
                        ...config,
                        modes: modes.length > 0 ? modes : [value],
                      });
                    }}
                    className="sr-only"
                  />
                  {label}
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-sans text-14 font-medium text-ink">
            Scope
          </legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "all" as TrainerScope, label: "All kana" },
                { value: "dakuten" as TrainerScope, label: "Dakuten only" },
                { value: "rows" as TrainerScope, label: "Specific rows" },
              ] as const
            ).map(({ value, label }) => (
              <label
                key={value}
                className={cn(
                  "cursor-pointer rounded border px-3 py-2 font-sans text-14",
                  config.scope === value
                    ? "border-indigo bg-indigo/10 text-indigo"
                    : "border-border text-ink-soft",
                )}
              >
                <input
                  type="radio"
                  name="scope"
                  value={value}
                  checked={config.scope === value}
                  onChange={() => setConfig({ ...config, scope: value })}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>

          {config.scope === "rows" && (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {getSelectableRows().map((row) => {
                const checked = config.selectedRows.includes(row);
                return (
                  <label
                    key={row}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 rounded border px-2 py-1.5 font-sans text-14",
                      checked
                        ? "border-indigo bg-indigo/10 text-indigo"
                        : "border-border text-ink-soft",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        const selectedRows = checked
                          ? config.selectedRows.filter((r) => r !== row)
                          : [...config.selectedRows, row];
                        setConfig({ ...config, selectedRows });
                      }}
                      className="h-4 w-4 accent-indigo"
                    />
                    {ROW_LABELS[row] ?? row}
                  </label>
                );
              })}
            </div>
          )}
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="question-count">Questions per session</Label>
          <select
            id="question-count"
            value={config.questionCount}
            onChange={(event) =>
              setConfig({
                ...config,
                questionCount: Number(event.target.value),
              })
            }
            className="h-10 w-full rounded border border-border bg-paper px-3 font-sans text-16 text-ink"
          >
            {QUESTION_COUNTS.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
          <p className="font-sans text-14 text-ink-soft">
            Up to {poolSize} characters available in this scope.
          </p>
        </div>

        {setupError && (
          <p className="font-sans text-14 text-error">{setupError}</p>
        )}

        <Button type="submit" className="w-full">
          Start session
        </Button>
      </form>
    </div>
  );
}
