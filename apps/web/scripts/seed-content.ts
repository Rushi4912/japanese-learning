/**
 * One-off seed script: upsert N5 vocab + kanji from data/*.json into Supabase.
 *
 * Usage:
 *   SUPABASE_SERVICE_ROLE_KEY=... npm run seed:content
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (service role
 * bypasses RLS for content writes). Do not expose the service role key to the client.
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { createClient } from "@supabase/supabase-js";

import {
  collectVerifyWarnings,
  parseSeedJson,
} from "../lib/content/parse-seed-json";
import { assignSlugs } from "../lib/content/slug";
import type { KanjiSeedEntry, VocabSeedEntry } from "../lib/content/seed-types";
import { buildKanjiVocabPairs } from "../lib/kanji/vocab-links";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, "../data");

const VOCAB_PATH = join(DATA_DIR, "jlpt-n5-vocab.json");
const KANJI_PATH = join(DATA_DIR, "kanji-n5.json");

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function mapVocabRow(entry: VocabSeedEntry & { slug: string }) {
  return {
    slug: entry.slug,
    word: entry.word,
    reading: entry.reading,
    meanings: entry.meanings,
    part_of_speech: entry.partOfSpeech ?? [],
    jlpt_level: entry.jlptLevel ?? "N5",
    example_sentence: entry.exampleSentence ?? null,
    notes: entry.notes ?? null,
  };
}

function mapKanjiRow(entry: KanjiSeedEntry & { slug: string }) {
  return {
    slug: entry.slug,
    character: entry.character,
    meanings: entry.meanings,
    primary_reading: entry.primaryReading ?? null,
    onyomi: entry.onyomi ?? [],
    kunyomi: entry.kunyomi ?? [],
    stroke_count: entry.strokeCount ?? null,
    jlpt_level: entry.jlptLevel ?? "N5",
    radical: entry.radical ?? null,
    example_words: entry.exampleWords ?? [],
  };
}

async function main() {
  const url = requireEnv("NEXT_PUBLIC_SUPABASE_URL");
  const serviceRoleKey = requireEnv("SUPABASE_SERVICE_ROLE_KEY");

  const supabase = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const vocabRaw = readFileSync(VOCAB_PATH, "utf8");
  const kanjiRaw = readFileSync(KANJI_PATH, "utf8");

  const vocabEntries = parseSeedJson<VocabSeedEntry[]>(VOCAB_PATH);
  const kanjiEntries = parseSeedJson<KanjiSeedEntry[]>(KANJI_PATH);

  const vocabWithSlugs = assignSlugs(vocabEntries);
  const kanjiWithSlugs = assignSlugs(kanjiEntries);

  const verifyWarnings = [
    ...collectVerifyWarnings(vocabRaw, vocabEntries),
    ...collectVerifyWarnings(kanjiRaw, kanjiEntries),
  ];

  if (verifyWarnings.length > 0) {
    console.warn("\n⚠ Entries flagged TODO_VERIFY in seed files:");
    for (const warning of verifyWarnings) {
      console.warn(`  - ${warning}`);
    }
    console.warn("");
  }

  console.log(`Seeding ${vocabWithSlugs.length} vocab + ${kanjiWithSlugs.length} kanji…`);

  const { error: vocabError } = await supabase
    .from("vocab")
    .upsert(vocabWithSlugs.map(mapVocabRow), { onConflict: "slug" });

  if (vocabError) {
    throw new Error(`Vocab upsert failed: ${vocabError.message}`);
  }

  const { error: kanjiError } = await supabase
    .from("kanji")
    .upsert(kanjiWithSlugs.map(mapKanjiRow), { onConflict: "character" });

  if (kanjiError) {
    throw new Error(`Kanji upsert failed: ${kanjiError.message}`);
  }

  const { data: kanjiRows, error: kanjiFetchError } = await supabase
    .from("kanji")
    .select("id, character");

  const { data: vocabRows, error: vocabFetchError } = await supabase
    .from("vocab")
    .select("id, slug");

  if (kanjiFetchError || vocabFetchError) {
    throw new Error("Failed to fetch kanji/vocab IDs for join table seeding");
  }

  const kanjiIdByCharacter = new Map(
    (kanjiRows ?? []).map((row) => [row.character as string, row.id as string]),
  );
  const vocabIdBySlug = new Map(
    (vocabRows ?? []).map((row) => [row.slug as string, row.id as string]),
  );

  const joinRows = buildKanjiVocabPairs()
    .map(({ character, vocabSlug }) => {
      const kanjiId = kanjiIdByCharacter.get(character);
      const vocabId = vocabIdBySlug.get(vocabSlug);
      if (!kanjiId || !vocabId) {
        return null;
      }
      return { kanji_id: kanjiId, vocab_id: vocabId };
    })
    .filter((row): row is { kanji_id: string; vocab_id: string } => row !== null);

  if (joinRows.length > 0) {
    const { error: joinError } = await supabase
      .from("kanji_vocab")
      .upsert(joinRows, { onConflict: "kanji_id,vocab_id" });

    if (joinError) {
      throw new Error(`kanji_vocab upsert failed: ${joinError.message}`);
    }
    console.log(`Seeded ${joinRows.length} kanji_vocab links`);
  }

  const collisionSlugs = [
    ...vocabWithSlugs.filter((e) => /-\d+$/.test(e.slug) || e.slugBase),
    ...kanjiWithSlugs.filter((e) => /-\d+$/.test(e.slug) || e.slugBase),
  ];

  if (collisionSlugs.length > 0) {
    console.log("Collision-safe slugs assigned:");
    for (const entry of collisionSlugs) {
      const label =
        "word" in entry ? `${entry.word} (${entry.reading})` : entry.character;
      console.log(`  ${label} → /${"word" in entry ? "dictionary" : "kanji"}/${entry.slug}`);
    }
  }

  console.log("✓ Seed complete.");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
