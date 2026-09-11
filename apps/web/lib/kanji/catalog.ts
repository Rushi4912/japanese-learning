import { join } from "node:path";

import { createClient } from "@supabase/supabase-js";

import { assignSlugs } from "@/lib/content/slug";
import type { KanjiSeedEntry } from "@/lib/content/seed-types";
import { parseSeedJson } from "@/lib/content/parse-seed-json";
import type { JlptLevel } from "@/components/ui/badge";
import type { KanjiEntry } from "@/lib/seo/types";

const KANJI_PATH = join(process.cwd(), "data/kanji-n5.json");

function loadSeedKanji(): KanjiSeedEntry[] {
  return parseSeedJson<KanjiSeedEntry[]>(KANJI_PATH);
}

function mapToKanjiEntry(
  seed: KanjiSeedEntry & { slug: string },
): KanjiEntry {
  return {
    slug: seed.slug,
    character: seed.character,
    meanings: seed.meanings,
    primaryReading: seed.primaryReading,
    onyomi: seed.onyomi,
    kunyomi: seed.kunyomi,
    strokeCount: seed.strokeCount,
    jlptLevel: seed.jlptLevel,
    radical: seed.radical,
    exampleWords: seed.exampleWords,
    strokeOrder: seed.strokeOrder,
  };
}

function mapDbRowToKanji(row: Record<string, unknown>): KanjiEntry | null {
  const slug = row.slug;
  const character = row.character;

  if (typeof slug !== "string" || typeof character !== "string") {
    return null;
  }

  const meanings = Array.isArray(row.meanings)
    ? row.meanings.filter((m): m is string => typeof m === "string")
    : [];

  const onyomi = Array.isArray(row.onyomi)
    ? row.onyomi.filter((r): r is string => typeof r === "string")
    : [];

  const kunyomi = Array.isArray(row.kunyomi)
    ? row.kunyomi.filter((r): r is string => typeof r === "string")
    : [];

  const exampleWords = Array.isArray(row.example_words)
    ? row.example_words.filter((w): w is string => typeof w === "string")
    : [];

  const strokeOrder = Array.isArray(row.stroke_order)
    ? row.stroke_order.filter((s): s is string => typeof s === "string")
    : undefined;

  return {
    slug,
    character,
    meanings,
    primaryReading:
      typeof row.primary_reading === "string" ? row.primary_reading : undefined,
    onyomi,
    kunyomi,
    strokeCount:
      typeof row.stroke_count === "number" ? row.stroke_count : undefined,
    jlptLevel:
      typeof row.jlpt_level === "string"
        ? (row.jlpt_level as JlptLevel)
        : undefined,
    radical: typeof row.radical === "string" ? row.radical : undefined,
    exampleWords,
    strokeOrder,
  };
}

let cachedKanji: KanjiEntry[] | null = null;
let cachedByCharacter: Map<string, KanjiEntry> | null = null;
let cachedBySlug: Map<string, KanjiEntry> | null = null;

function getSeedKanjiCatalog(): KanjiEntry[] {
  if (!cachedKanji) {
    const withSlugs = assignSlugs(loadSeedKanji());
    cachedKanji = withSlugs.map(mapToKanjiEntry);
    cachedByCharacter = new Map(
      cachedKanji.map((entry) => [entry.character, entry]),
    );
    cachedBySlug = new Map(cachedKanji.map((entry) => [entry.slug, entry]));
  }
  return cachedKanji;
}

function ensureMaps(): void {
  getSeedKanjiCatalog();
}

async function fetchKanjiFromDb(): Promise<KanjiEntry[] | null> {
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
    .from("kanji")
    .select("*")
    .order("stroke_count", { ascending: true });

  if (error || !data?.length) {
    return null;
  }

  return data
    .map((row) => mapDbRowToKanji(row as Record<string, unknown>))
    .filter((entry): entry is KanjiEntry => entry !== null);
}

export function getAllKanji(): KanjiEntry[] {
  return getSeedKanjiCatalog();
}

export async function getAllKanjiAsync(): Promise<KanjiEntry[]> {
  const fromDb = await fetchKanjiFromDb();
  if (fromDb?.length) {
    return fromDb;
  }
  return getSeedKanjiCatalog();
}

export function getKanjiByCharacter(character: string): KanjiEntry | null {
  ensureMaps();
  return cachedByCharacter?.get(character) ?? null;
}

export function getKanjiBySlug(slug: string): KanjiEntry | null {
  ensureMaps();
  return cachedBySlug?.get(slug) ?? null;
}

export async function getKanjiBySlugAsync(
  slug: string,
): Promise<KanjiEntry | null> {
  const catalog = await getAllKanjiAsync();
  return catalog.find((entry) => entry.slug === slug) ?? null;
}

export function getAllKanjiSlugs(): string[] {
  return getAllKanji().map((entry) => entry.slug);
}

export async function getKanjiByJlptLevel(
  level: JlptLevel,
): Promise<KanjiEntry[]> {
  const catalog = await getAllKanjiAsync();
  return catalog
    .filter((entry) => entry.jlptLevel === level)
    .sort((a, b) => (a.strokeCount ?? 0) - (b.strokeCount ?? 0));
}

export function groupKanjiByStrokeCount(
  entries: KanjiEntry[],
): Map<number, KanjiEntry[]> {
  const groups = new Map<number, KanjiEntry[]>();

  for (const entry of entries) {
    const count = entry.strokeCount ?? 0;
    const list = groups.get(count) ?? [];
    list.push(entry);
    groups.set(count, list);
  }

  for (const [count, list] of groups) {
    groups.set(
      count,
      [...list].sort((a, b) => a.character.localeCompare(b.character, "ja")),
    );
  }

  return groups;
}

/** Extract unique kanji characters from a Japanese string. */
export function extractKanjiCharacters(text: string): string[] {
  const matches = text.match(/\p{Script=Han}/gu);
  if (!matches) {
    return [];
  }
  return [...new Set(matches)];
}
