import type { SupabaseClient } from "@supabase/supabase-js";

import type { ExampleSentence } from "@/lib/seo/types";

import type { FlashcardFace, StudyCard, UserDeckSummary } from "./types";

const DEFAULT_DECK_NAME = "My vocabulary";

interface VocabRow {
  id: string;
  slug: string;
  word: string;
  reading: string;
  meanings: string[];
  example_sentence: ExampleSentence | null;
}

interface KanjiRow {
  id: string;
  slug: string;
  character: string;
  meanings: string[];
  primary_reading: string | null;
}

interface DeckCardRow {
  id: string;
  deck_id: string;
  ease_factor: number;
  interval_days: number;
  repetition: number;
  next_review_at: string | null;
  vocab: VocabRow | VocabRow[] | null;
  kanji: KanjiRow | KanjiRow[] | null;
  decks: { name: string } | { name: string }[] | null;
}

function firstRelation<T>(value: T | T[] | null): T | null {
  if (!value) {
    return null;
  }
  return Array.isArray(value) ? value[0] ?? null : value;
}

function toFlashcardFace(row: DeckCardRow): FlashcardFace | null {
  const vocab = firstRelation(row.vocab);
  if (vocab) {
    return {
      word: vocab.word,
      reading: vocab.reading,
      meaning: vocab.meanings.join("; "),
      example: vocab.example_sentence ?? undefined,
    };
  }

  const kanji = firstRelation(row.kanji);
  if (kanji) {
    return {
      word: kanji.character,
      reading: kanji.primary_reading ?? undefined,
      meaning: kanji.meanings.join("; "),
    };
  }

  return null;
}

export function mapDeckCardRow(row: DeckCardRow): StudyCard | null {
  const face = toFlashcardFace(row);
  if (!face) {
    return null;
  }

  const deck = firstRelation(row.decks);

  return {
    id: row.id,
    deckId: row.deck_id,
    deckName: deck?.name ?? "Deck",
    easeFactor: row.ease_factor,
    intervalDays: row.interval_days,
    repetition: row.repetition,
    face,
  };
}

const DECK_CARD_SELECT = `
  id,
  deck_id,
  ease_factor,
  interval_days,
  repetition,
  next_review_at,
  vocab ( id, slug, word, reading, meanings, example_sentence ),
  kanji ( id, slug, character, meanings, primary_reading ),
  decks ( name )
`;

export async function getUserDecks(
  supabase: SupabaseClient,
  userId: string,
): Promise<UserDeckSummary[]> {
  const { data: decks, error } = await supabase
    .from("decks")
    .select("id, name")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) {
    throw error;
  }

  const now = new Date().toISOString();
  const summaries: UserDeckSummary[] = [];

  for (const deck of decks ?? []) {
    const { count, error: countError } = await supabase
      .from("deck_cards")
      .select("id", { count: "exact", head: true })
      .eq("deck_id", deck.id)
      .eq("user_id", userId)
      .or(`next_review_at.is.null,next_review_at.lte.${now}`);

    if (countError) {
      throw countError;
    }

    summaries.push({
      id: deck.id,
      name: deck.name,
      dueCount: count ?? 0,
    });
  }

  return summaries;
}

export async function getDueCards(
  supabase: SupabaseClient,
  userId: string,
  options: { deckId?: string; limit: number },
): Promise<StudyCard[]> {
  const now = new Date().toISOString();

  let query = supabase
    .from("deck_cards")
    .select(DECK_CARD_SELECT)
    .eq("user_id", userId)
    .or(`next_review_at.is.null,next_review_at.lte.${now}`)
    .order("next_review_at", { ascending: true, nullsFirst: true })
    .limit(options.limit);

  if (options.deckId) {
    query = query.eq("deck_id", options.deckId);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return (data as DeckCardRow[])
    .map(mapDeckCardRow)
    .filter((card): card is StudyCard => card !== null);
}

export async function getDeckCardById(
  supabase: SupabaseClient,
  userId: string,
  cardId: string,
): Promise<{
  id: string;
  ease_factor: number;
  interval_days: number;
  repetition: number;
} | null> {
  const { data, error } = await supabase
    .from("deck_cards")
    .select("id, ease_factor, interval_days, repetition")
    .eq("id", cardId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function getOrCreateDefaultDeck(
  supabase: SupabaseClient,
  userId: string,
): Promise<string> {
  const { data: existing, error: selectError } = await supabase
    .from("decks")
    .select("id")
    .eq("user_id", userId)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (selectError) {
    throw selectError;
  }

  if (existing) {
    return existing.id;
  }

  const { data: created, error: insertError } = await supabase
    .from("decks")
    .insert({ user_id: userId, name: DEFAULT_DECK_NAME })
    .select("id")
    .single();

  if (insertError) {
    throw insertError;
  }

  return created.id;
}

export async function getVocabIdBySlug(
  supabase: SupabaseClient,
  slug: string,
): Promise<string | null> {
  const { data, error } = await supabase
    .from("vocab")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data?.id ?? null;
}
