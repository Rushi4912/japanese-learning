import type { KanaEntry } from "@/lib/kana";

import type {
  DrillMode,
  TrainerConfig,
  TrainerQuestion,
  TrainerSessionState,
} from "./types";
import { buildTrainerPool } from "./filter";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickMode(modes: DrillMode[]): DrillMode {
  if (modes.length === 1) {
    return modes[0];
  }
  return modes[Math.floor(Math.random() * modes.length)];
}

function pickDistractors(
  pool: KanaEntry[],
  correct: KanaEntry,
  count: number,
): KanaEntry[] {
  const candidates = pool.filter(
    (entry) =>
      entry.romaji !== correct.romaji || entry.script !== correct.script,
  );
  return shuffle(candidates).slice(0, count);
}

function buildQuestion(entry: KanaEntry, mode: DrillMode, pool: KanaEntry[]): TrainerQuestion {
  const distractors = pickDistractors(pool, entry, 3);

  if (mode === "recognition") {
    const options = shuffle([
      entry.romaji,
      ...distractors.map((d) => d.romaji),
    ]);
    return {
      entry,
      mode,
      options,
      correctAnswer: entry.romaji,
    };
  }

  const options = shuffle([
    entry.character,
    ...distractors.map((d) => d.character),
  ]);
  return {
    entry,
    mode,
    options,
    correctAnswer: entry.character,
  };
}

export function createTrainerSession(config: TrainerConfig): TrainerSessionState | null {
  const pool = buildTrainerPool(config);
  if (pool.length < 4) {
    return null;
  }

  const count = Math.min(config.questionCount, pool.length);
  const selected = shuffle(pool).slice(0, count);
  const questions = selected.map((entry) =>
    buildQuestion(entry, pickMode(config.modes), pool),
  );

  return {
    questions,
    currentIndex: 0,
    correct: 0,
    incorrect: 0,
    answers: [],
    showingFeedback: false,
    lastAnswerCorrect: null,
  };
}

export function submitAnswer(
  session: TrainerSessionState,
  selected: string,
): TrainerSessionState {
  const question = session.questions[session.currentIndex];
  const isCorrect = selected === question.correctAnswer;

  const answers = [
    ...session.answers,
    {
      questionIndex: session.currentIndex,
      selected,
      correct: isCorrect,
    },
  ];

  return {
    ...session,
    correct: session.correct + (isCorrect ? 1 : 0),
    incorrect: session.incorrect + (isCorrect ? 0 : 1),
    answers,
    showingFeedback: true,
    lastAnswerCorrect: isCorrect,
  };
}

export function advanceSession(session: TrainerSessionState): TrainerSessionState {
  const nextIndex = session.currentIndex + 1;
  return {
    ...session,
    currentIndex: nextIndex,
    showingFeedback: false,
    lastAnswerCorrect: null,
  };
}

export function isSessionComplete(session: TrainerSessionState): boolean {
  return session.currentIndex >= session.questions.length;
}
