import type { SupabaseClient } from "@supabase/supabase-js";

import type { JlptLevel } from "@/components/ui/badge";
import { getVocabAudioPath } from "@/lib/dictionary/audio";
import { getAllVocab, getVocabByJlptLevel } from "@/lib/dictionary/catalog";
import { getAllKanjiAsync, getKanjiByJlptLevel } from "@/lib/kanji/catalog";
import type {
  QuizKanjiPoolItem,
  QuizMode,
  QuizPoolItem,
  QuizVocabPoolItem,
} from "@/lib/quiz/types";

function vocabToPoolItem(entry: {
  slug: string;
  word: string;
  reading: string;
  meanings: string[];
}): QuizVocabPoolItem {
  return {
    kind: "vocab",
    slug: entry.slug,
    word: entry.word,
    reading: entry.reading,
    meaning: entry.meanings.join("; "),
    audioUrl: getVocabAudioPath(entry.slug),
  };
}

function kanjiToPoolItem(entry: {
  slug: string;
  character: string;
  meanings: string[];
  primaryReading?: string;
  onyomi?: string[];
  kunyomi?: string[];
}): QuizKanjiPoolItem | null {
  const reading =
    entry.primaryReading ??
    entry.kunyomi?.[0] ??
    entry.onyomi?.[0] ??
    null;

  if (!reading) {
    return null;
  }

  return {
    kind: "kanji",
    slug: entry.slug,
    character: entry.character,
    reading,
    meaning: entry.meanings.join("; "),
  };
}

export async function getJlptPool(
  mode: QuizMode,
  level: JlptLevel,
): Promise<QuizPoolItem[]> {
  if (mode === "kanji-reading") {
    const kanji = await getKanjiByJlptLevel(level);
    return kanji
      .map(kanjiToPoolItem)
      .filter((item): item is QuizKanjiPoolItem => item !== null);
  }

  const vocab = await getVocabByJlptLevel(level);
  return vocab.map(vocabToPoolItem);
}

type VocabRelation = {
  slug: string;
  word: string;
  reading: string;
  meanings: string[];
};

type KanjiRelation = {
  slug: string;
  character: string;
  meanings: string[];
  primary_reading: string | null;
  onyomi: string[] | null;
  kunyomi: string[] | null;
};

interface DeckCardRow {
  vocab: VocabRelation | VocabRelation[] | null;
  kanji: KanjiRelation | KanjiRelation[] | null;
}

function firstRelation<T>(value: T | T[] | null): T | null {
  if (!value) {
    return null;
  }
  return Array.isArray(value) ? value[0] ?? null : value;
}

/**
 * Due or weak deck cards: overdue, never reviewed, low repetition, or low ease.
 */
export async function getDeckWeakPool(
  supabase: SupabaseClient,
  userId: string,
  mode: QuizMode,
): Promise<QuizPoolItem[]> {
  const now = new Date().toISOString();

  const { data, error } = await supabase
    .from("deck_cards")
    .select(
      `
      vocab ( slug, word, reading, meanings ),
      kanji ( slug, character, meanings, primary_reading, onyomi, kunyomi )
    `,
    )
    .eq("user_id", userId)
    .or(
      `next_review_at.is.null,next_review_at.lte.${now},repetition.lt.2,ease_factor.lt.2.2`,
    )
    .order("next_review_at", { ascending: true, nullsFirst: true })
    .limit(60);

  if (error) {
    throw error;
  }

  const items: QuizPoolItem[] = [];

  for (const row of data as DeckCardRow[]) {
    const vocab = firstRelation(row.vocab);
    const kanji = firstRelation(row.kanji);

    if (vocab && mode !== "kanji-reading") {
      items.push(vocabToPoolItem(vocab));
    }

    if (kanji && mode === "kanji-reading") {
      const item = kanjiToPoolItem({
        slug: kanji.slug,
        character: kanji.character,
        meanings: kanji.meanings,
        primaryReading: kanji.primary_reading ?? undefined,
        onyomi: kanji.onyomi ?? undefined,
        kunyomi: kanji.kunyomi ?? undefined,
      });
      if (item) {
        items.push(item);
      }
    }
  }

  return items;
}

/** Fallback vocab pool when JLPT level has sparse data. */
export async function getVocabFallbackPool(): Promise<QuizVocabPoolItem[]> {
  const vocab = await getAllVocab();
  return vocab.map(vocabToPoolItem);
}

/** Reading strings for kanji distractors. */
export async function getKanjiReadingDistractors(
  level?: JlptLevel,
): Promise<string[]> {
  const kanji = level
    ? await getKanjiByJlptLevel(level)
    : await getAllKanjiAsync();

  return kanji
    .map((entry) => kanjiToPoolItem(entry))
    .filter((item): item is QuizKanjiPoolItem => item !== null)
    .map((item) => item.reading);
}
