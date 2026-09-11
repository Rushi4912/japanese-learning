import type { JlptLevel } from "@/components/ui/badge";

export const QUIZ_MODES = [
  "vocab-meaning",
  "kanji-reading",
  "listening",
] as const;

export type QuizMode = (typeof QUIZ_MODES)[number];

export const QUIZ_SOURCES = ["jlpt", "deck"] as const;

export type QuizSource = (typeof QUIZ_SOURCES)[number];

export interface GenerateQuizRequest {
  source: QuizSource;
  mode: QuizMode;
  jlptLevel?: JlptLevel;
  count?: number;
}

export interface QuizQuestion {
  id: string;
  mode: QuizMode;
  /** Japanese word or kanji — omitted for listening until answered. */
  prompt?: string;
  promptReading?: string;
  audioUrl?: string;
  options: string[];
  correctIndex: number;
  slug?: string;
}

export interface GenerateQuizResponse {
  quizType: string;
  questions: QuizQuestion[];
}

export interface QuizVocabPoolItem {
  kind: "vocab";
  slug: string;
  word: string;
  reading: string;
  meaning: string;
  audioUrl: string;
}

export interface QuizKanjiPoolItem {
  kind: "kanji";
  slug: string;
  character: string;
  reading: string;
  meaning: string;
}

export type QuizPoolItem = QuizVocabPoolItem | QuizKanjiPoolItem;
