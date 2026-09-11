import { createClient } from "@supabase/supabase-js";

import { getSeedVocabCatalog } from "@/lib/dictionary/catalog";
import type { DictionaryEntry } from "@/lib/dictionary/types";
import { extractKanjiCharacters } from "./catalog";

/**
 * Vocab words that contain a given kanji.
 *
 * Do NOT query `vocab WHERE word LIKE '%漢%'` for this — it works at our
 * current scale (~100 kanji / ~800 vocab) but will not index or scale past
 * that. Use the `kanji_vocab` join table (see supabase/migrations/0002_kanji_vocab.sql)
 * in production and the in-memory join index below for static builds.
 */

let seedJoinIndex: Map<string, DictionaryEntry[]> | null = null;

function buildSeedJoinIndex(): Map<string, DictionaryEntry[]> {
  if (seedJoinIndex) {
    return seedJoinIndex;
  }

  const index = new Map<string, DictionaryEntry[]>();
  const vocab = getSeedVocabCatalog();

  for (const entry of vocab) {
    const characters = extractKanjiCharacters(entry.word);
    for (const character of characters) {
      const list = index.get(character) ?? [];
      if (!list.some((v) => v.slug === entry.slug)) {
        list.push(entry);
      }
      index.set(character, list);
    }
  }

  for (const [character, list] of index) {
    index.set(
      character,
      [...list].sort((a, b) => a.reading.localeCompare(b.reading, "ja")),
    );
  }

  seedJoinIndex = index;
  return index;
}

async function fetchVocabFromJoinTable(
  character: string,
): Promise<DictionaryEntry[] | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: kanjiRow, error: kanjiError } = await supabase
    .from("kanji")
    .select("id")
    .eq("character", character)
    .maybeSingle();

  if (kanjiError || !kanjiRow?.id) {
    return null;
  }

  const { data: links, error: linkError } = await supabase
    .from("kanji_vocab")
    .select("vocab_id")
    .eq("kanji_id", kanjiRow.id);

  if (linkError || !links?.length) {
    return links?.length === 0 ? [] : null;
  }

  const vocabIds = links.map((row) => row.vocab_id as string);

  const { data: vocabRows, error: vocabError } = await supabase
    .from("vocab")
    .select("*")
    .in("id", vocabIds)
    .order("reading", { ascending: true });

  if (vocabError || !vocabRows) {
    return null;
  }

  const seedBySlug = new Map(
    getSeedVocabCatalog().map((entry) => [entry.slug, entry]),
  );

  return vocabRows
    .map((row) => {
      const slug = row.slug as string;
      const fromSeed = seedBySlug.get(slug);
      if (fromSeed) {
        return fromSeed;
      }
      return {
        slug,
        word: row.word as string,
        reading: row.reading as string,
        romaji: slug.replace(/-\d+$/, "").replace(/-/g, ""),
        meanings: (row.meanings as string[]) ?? [],
        jlptLevel: row.jlpt_level as DictionaryEntry["jlptLevel"],
      } satisfies DictionaryEntry;
    })
    .sort((a, b) => a.reading.localeCompare(b.reading, "ja"));
}

export function getVocabForKanjiFromSeed(character: string): DictionaryEntry[] {
  return buildSeedJoinIndex().get(character) ?? [];
}

export async function getVocabForKanji(
  character: string,
): Promise<DictionaryEntry[]> {
  const fromDb = await fetchVocabFromJoinTable(character);
  if (fromDb !== null) {
    return fromDb;
  }
  return getVocabForKanjiFromSeed(character);
}

/** Build (kanji character, vocab slug) pairs for seeding kanji_vocab. */
export function buildKanjiVocabPairs(): Array<{
  character: string;
  vocabSlug: string;
}> {
  const pairs: Array<{ character: string; vocabSlug: string }> = [];
  const index = buildSeedJoinIndex();

  for (const [character, entries] of index) {
    for (const entry of entries) {
      pairs.push({ character, vocabSlug: entry.slug });
    }
  }

  return pairs;
}
