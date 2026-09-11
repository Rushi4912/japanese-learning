import type { JlptLevel } from "@/components/ui/badge";
import type { SupabaseClient } from "@supabase/supabase-js";

import {
  getDeckWeakPool,
  getJlptPool,
  getKanjiReadingDistractors,
  getVocabFallbackPool,
} from "@/lib/quiz/pools";
import type {
  GenerateQuizRequest,
  GenerateQuizResponse,
  QuizKanjiPoolItem,
  QuizMode,
  QuizPoolItem,
  QuizQuestion,
  QuizSource,
  QuizVocabPoolItem,
} from "@/lib/quiz/types";
import {
  buildMultipleChoice,
  sampleWithoutReplacement,
} from "@/lib/quiz/utils";

const DEFAULT_COUNT = 10;
const MIN_POOL_SIZE = 4;
const MAX_COUNT = 20;

function buildQuizType(
  mode: QuizMode,
  source: QuizSource,
  jlptLevel?: JlptLevel,
): string {
  if (source === "deck") {
    return `quiz-${mode}-deck`;
  }
  return `quiz-${mode}-jlpt-${(jlptLevel ?? "n5").toLowerCase()}`;
}

function questionId(index: number, slug: string): string {
  return `${index}-${slug}`;
}

function generateVocabMeaningQuestion(
  item: QuizVocabPoolItem,
  pool: QuizVocabPoolItem[],
  index: number,
): QuizQuestion {
  const distractors = pool.map((entry) => entry.meaning);
  const { options, correctIndex } = buildMultipleChoice(
    item.meaning,
    distractors,
  );

  return {
    id: questionId(index, item.slug),
    mode: "vocab-meaning",
    prompt: item.word,
    promptReading: item.reading,
    options,
    correctIndex,
    slug: item.slug,
  };
}

function generateKanjiReadingQuestion(
  item: QuizKanjiPoolItem,
  distractors: string[],
  index: number,
): QuizQuestion {
  const { options, correctIndex } = buildMultipleChoice(
    item.reading,
    distractors,
  );

  return {
    id: questionId(index, item.slug),
    mode: "kanji-reading",
    prompt: item.character,
    options,
    correctIndex,
    slug: item.slug,
  };
}

function generateListeningQuestion(
  item: QuizVocabPoolItem,
  pool: QuizVocabPoolItem[],
  index: number,
): QuizQuestion {
  const distractors = pool.map((entry) => entry.word);
  const { options, correctIndex } = buildMultipleChoice(item.word, distractors);

  return {
    id: questionId(index, item.slug),
    mode: "listening",
    audioUrl: item.audioUrl,
    options,
    correctIndex,
    slug: item.slug,
  };
}

async function loadPool(
  request: GenerateQuizRequest,
  supabase: SupabaseClient | null,
  userId: string | null,
): Promise<QuizPoolItem[]> {
  if (request.source === "deck") {
    if (!supabase || !userId) {
      throw new Error("Sign in to quiz your deck.");
    }
    return getDeckWeakPool(supabase, userId, request.mode);
  }

  if (!request.jlptLevel) {
    throw new Error("JLPT level is required.");
  }

  let pool = await getJlptPool(request.mode, request.jlptLevel);

  if (pool.length < MIN_POOL_SIZE && request.mode !== "kanji-reading") {
    pool = await getVocabFallbackPool();
  }

  return pool;
}

export async function generateQuiz(
  request: GenerateQuizRequest,
  supabase: SupabaseClient | null,
  userId: string | null,
): Promise<GenerateQuizResponse> {
  const count = Math.min(
    MAX_COUNT,
    Math.max(4, request.count ?? DEFAULT_COUNT),
  );

  const pool = await loadPool(request, supabase, userId);

  if (pool.length < MIN_POOL_SIZE) {
    throw new Error(
      "Not enough items for this quiz. Add more words to your deck or pick another level.",
    );
  }

  const selected = sampleWithoutReplacement(pool, count);
  const vocabPool = pool.filter(
    (item): item is QuizVocabPoolItem => item.kind === "vocab",
  );
  const kanjiDistractors = await getKanjiReadingDistractors(request.jlptLevel);

  const questions: QuizQuestion[] = selected.map((item, index) => {
    if (request.mode === "vocab-meaning" && item.kind === "vocab") {
      return generateVocabMeaningQuestion(item, vocabPool, index);
    }

    if (request.mode === "listening" && item.kind === "vocab") {
      return generateListeningQuestion(item, vocabPool, index);
    }

    if (request.mode === "kanji-reading" && item.kind === "kanji") {
      return generateKanjiReadingQuestion(item, kanjiDistractors, index);
    }

    throw new Error("Pool item does not match the selected quiz mode.");
  });

  return {
    quizType: buildQuizType(request.mode, request.source, request.jlptLevel),
    questions,
  };
}
