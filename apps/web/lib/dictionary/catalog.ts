import { join } from "node:path";

import { createClient } from "@supabase/supabase-js";

import { assignSlugs } from "@/lib/content/slug";
import type { VocabSeedEntry } from "@/lib/content/seed-types";
import { parseSeedJson } from "@/lib/content/parse-seed-json";
import type { JlptLevel } from "@/components/ui/badge";
import type { DictionaryEntry } from "./types";

const VOCAB_PATH = join(process.cwd(), "data/jlpt-n5-vocab.json");

function loadSeedVocab(): VocabSeedEntry[] {
  return parseSeedJson<VocabSeedEntry[]>(VOCAB_PATH);
}

function mapSeedToEntry(
  seed: VocabSeedEntry & { slug: string },
): DictionaryEntry {
  return {
    slug: seed.slug,
    word: seed.word,
    reading: seed.reading,
    romaji: seed.readingRomaji,
    meanings: seed.meanings,
    partOfSpeech: seed.partOfSpeech,
    jlptLevel: seed.jlptLevel,
    exampleSentence: seed.exampleSentence,
    notes: seed.notes,
  };
}

function mapDbRowToEntry(row: Record<string, unknown>): DictionaryEntry | null {
  const slug = row.slug;
  const word = row.word;
  const reading = row.reading;

  if (typeof slug !== "string" || typeof word !== "string" || typeof reading !== "string") {
    return null;
  }

  const meanings = Array.isArray(row.meanings)
    ? row.meanings.filter((m): m is string => typeof m === "string")
    : [];

  const partOfSpeech = Array.isArray(row.part_of_speech)
    ? row.part_of_speech.filter((p): p is string => typeof p === "string")
    : undefined;

  const example = row.example_sentence;
  const exampleSentence =
    example &&
    typeof example === "object" &&
    example !== null &&
    "japanese" in example &&
    typeof (example as { japanese: unknown }).japanese === "string" &&
    "english" in example &&
    typeof (example as { english: unknown }).english === "string"
      ? {
          japanese: (example as { japanese: string }).japanese,
          reading:
            "reading" in example &&
            typeof (example as { reading?: unknown }).reading === "string"
              ? (example as { reading: string }).reading
              : undefined,
          english: (example as { english: string }).english,
        }
      : undefined;

  return {
    slug,
    word,
    reading,
    romaji: slug.replace(/-\d+$/, "").replace(/-/g, ""),
    meanings,
    partOfSpeech,
    jlptLevel:
      typeof row.jlpt_level === "string"
        ? (row.jlpt_level as JlptLevel)
        : undefined,
    exampleSentence,
    notes: typeof row.notes === "string" ? row.notes : undefined,
  };
}

let cachedSeed: DictionaryEntry[] | null = null;

function getSeedCatalog(): DictionaryEntry[] {
  if (!cachedSeed) {
    cachedSeed = assignSlugs(loadSeedVocab()).map(mapSeedToEntry);
  }
  return cachedSeed;
}

/** Sync seed catalog — used by kanji_vocab join index at build time. */
export function getSeedVocabCatalog(): DictionaryEntry[] {
  return getSeedCatalog();
}

async function fetchCatalogFromDb(): Promise<DictionaryEntry[] | null> {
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

  const { data, error } = await supabase
    .from("vocab")
    .select("*")
    .order("reading", { ascending: true });

  if (error || !data?.length) {
    return null;
  }

  return data
    .map((row) => mapDbRowToEntry(row as Record<string, unknown>))
    .filter((entry): entry is DictionaryEntry => entry !== null);
}

/** All vocabulary — Supabase when available, seed JSON fallback. */
export async function getAllVocab(): Promise<DictionaryEntry[]> {
  const fromDb = await fetchCatalogFromDb();
  if (fromDb?.length) {
    return fromDb;
  }
  return getSeedCatalog();
}

export function getAllVocabSlugs(): string[] {
  return getSeedCatalog().map((entry) => entry.slug);
}

export async function getVocabBySlug(
  slug: string,
): Promise<DictionaryEntry | null> {
  const catalog = await getAllVocab();
  return catalog.find((entry) => entry.slug === slug) ?? null;
}

export function getVocabBySlugFromSeed(slug: string): DictionaryEntry | null {
  return getSeedCatalog().find((entry) => entry.slug === slug) ?? null;
}

export async function getVocabByJlptLevel(
  level: JlptLevel,
): Promise<DictionaryEntry[]> {
  const catalog = await getAllVocab();
  return catalog
    .filter((entry) => entry.jlptLevel === level)
    .sort((a, b) => a.reading.localeCompare(b.reading, "ja"));
}

