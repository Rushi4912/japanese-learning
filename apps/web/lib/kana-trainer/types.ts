import type { KanaEntry, KanaScript } from "@/lib/kana";

export type DrillMode = "recognition" | "recall";
export type TrainerScope = "all" | "dakuten" | "rows";
export type TrainerPhase = "setup" | "drill" | "complete";

export interface TrainerConfig {
  script: KanaScript | "both";
  modes: DrillMode[];
  scope: TrainerScope;
  selectedRows: string[];
  questionCount: number;
}

export interface TrainerQuestion {
  entry: KanaEntry;
  mode: DrillMode;
  /** Romaji options (recognition) or kana character options (recall). */
  options: string[];
  correctAnswer: string;
}

export interface TrainerAnswer {
  questionIndex: number;
  selected: string;
  correct: boolean;
}

export interface TrainerSessionState {
  questions: TrainerQuestion[];
  currentIndex: number;
  correct: number;
  incorrect: number;
  answers: TrainerAnswer[];
  showingFeedback: boolean;
  lastAnswerCorrect: boolean | null;
}
