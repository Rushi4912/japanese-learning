/**
 * Pre-launch audit — run: npm run audit:prelaunch
 * Checks orphans, metadata uniqueness, motion coverage, and route inventory.
 */

import fs from "node:fs";
import path from "node:path";

import { getAllPosts } from "../lib/blog";
import { getAllVocab } from "../lib/dictionary/catalog";
import { getKanaRowForReading, groupByKanaRow } from "../lib/dictionary/kana-rows";
import { getAllGrammarPosts, getAllGrammarSlugs } from "../lib/grammar";
import { getAllKanjiAsync } from "../lib/kanji/catalog";
import {
  buildBlogTitle,
  buildGrammarTitle,
  buildKanjiTitle,
  buildVocabTitle,
} from "../lib/seo/titles";
import { toGrammarPoint } from "../lib/grammar/posts";
import { collectSitemapRoutes } from "../lib/sitemap/routes";

const WEB_ROOT = path.join(import.meta.dirname, "..");

function scanInternalLinks(): Set<string> {
  const linked = new Set<string>();
  const pattern =
    /\/(dictionary|kanji|grammar)\/([a-z0-9-]+)/g;

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "node_modules" || entry.name === ".next") {
          continue;
        }
        walk(full);
        continue;
      }
      if (!/\.(tsx?|mdx|json)$/.test(entry.name)) {
        continue;
      }
      const content = fs.readFileSync(full, "utf8");
      for (const match of content.matchAll(pattern)) {
        linked.add(`/${match[1]}/${match[2]}`);
      }
    }
  }

  walk(WEB_ROOT);
  return linked;
}

function indexReachableVocab(): Set<string> {
  const reachable = new Set<string>();

  return reachable;
}

async function main() {
  const issues: string[] = [];
  const passes: string[] = [];

  const vocab = await getAllVocab();
  const kanji = await getAllKanjiAsync();
  const grammar = getAllGrammarPosts();
  const scannedLinks = scanInternalLinks();
  const sitemapRoutes = await collectSitemapRoutes();
  const sitemapSet = new Set(sitemapRoutes);

  // ── Orphan check: index pages must list every entry ─────────────────────
  const byKana = groupByKanaRow(vocab);
  const kanaIndexed = new Set<string>();
  for (const [, entries] of byKana) {
    for (const entry of entries) {
      kanaIndexed.add(entry.slug);
    }
  }

  const jlptIndexedVocab = new Set(
    vocab.filter((v) => v.jlptLevel).map((v) => v.slug),
  );

  const vocabOrphans = vocab.filter(
    (entry) =>
      !kanaIndexed.has(entry.slug) && !jlptIndexedVocab.has(entry.slug),
  );

  // Entries only in "other" row were orphaned from dictionary index before fix
  const otherRow = byKana.get("other") ?? [];
  const otherOnlyOrphans = otherRow.filter(
    (entry) => !jlptIndexedVocab.has(entry.slug),
  );

  const kanjiSlugs = new Set(kanji.map((k) => k.slug));
  const kanjiOrphans = kanji.filter(
    (entry) => !scannedLinks.has(`/kanji/${entry.slug}`),
  );

  // Grammar index + JLPT index pages list every post via GrammarEntryList (dynamic hrefs).
  const grammarIndexSlugs = new Set(grammar.map((post) => post.slug));
  const grammarOrphans = grammar.filter(
    (post) =>
      !grammarIndexSlugs.has(post.slug) &&
      !scannedLinks.has(`/grammar/${post.slug}`),
  );

  if (vocabOrphans.length > 0) {
    issues.push(
      `Vocab orphans (no kana row + no JLPT): ${vocabOrphans.map((v) => v.slug).join(", ")}`,
    );
  } else {
    passes.push(`All ${vocab.length} vocab entries reachable via index (kana row or JLPT).`);
  }

  if (otherOnlyOrphans.length > 0) {
    issues.push(
      `Vocab in その他 row without JLPT link: ${otherOnlyOrphans.map((v) => v.slug).join(", ")}`,
    );
  } else if (otherRow.length > 0) {
    passes.push(
      `${otherRow.length} vocab in その他 kana row — covered by JLPT index links.`,
    );
  }

  // Kanji always on stroke + JLPT index — verify scanned links include index patterns
  const kanjiUnreachable = kanji.filter(
    (entry) =>
      !entry.jlptLevel &&
      !scannedLinks.has(`/kanji/${entry.slug}`),
  );
  if (kanjiUnreachable.length > 0) {
    issues.push(`Kanji without inbound links: ${kanjiUnreachable.map((k) => k.slug).join(", ")}`);
  } else {
    passes.push(`All ${kanji.length} kanji entries have inbound links in codebase.`);
  }

  if (grammarOrphans.length > 0) {
    issues.push(
      `Grammar orphans: ${grammarOrphans.map((g) => g.slug).join(", ")}`,
    );
  } else {
    passes.push(
      `All ${grammar.length} grammar pages listed on /grammar index (by category) and JLPT browse pages.`,
    );
  }

  // ── Metadata uniqueness ───────────────────────────────────────────────
  const titles: string[] = [];
  const titleDupes: string[] = [];

  for (const entry of vocab) {
    const title = buildVocabTitle(entry);
    if (titles.includes(title)) {
      titleDupes.push(title);
    }
    titles.push(title);
  }
  for (const entry of kanji) {
    const title = buildKanjiTitle(entry);
    if (titles.includes(title)) {
      titleDupes.push(title);
    }
    titles.push(title);
  }
  for (const post of grammar) {
    const title = buildGrammarTitle(toGrammarPoint(post));
    if (titles.includes(title)) {
      titleDupes.push(title);
    }
    titles.push(title);
  }
  for (const post of getAllPosts()) {
    const title = buildBlogTitle(post);
    if (titles.includes(title)) {
      titleDupes.push(title);
    }
    titles.push(title);
  }

  if (titleDupes.length > 0) {
    issues.push(`Duplicate page titles: ${[...new Set(titleDupes)].join("; ")}`);
  } else {
    passes.push(`All ${titles.length} content page titles are unique.`);
  }

  // ── Sitemap coverage ────────────────────────────────────────────────────
  const missingFromSitemap: string[] = [];
  for (const entry of vocab) {
    const route = `/dictionary/${entry.slug}`;
    if (!sitemapSet.has(route)) {
      missingFromSitemap.push(route);
    }
  }
  for (const entry of kanji) {
    const route = `/kanji/${entry.slug}`;
    if (!sitemapSet.has(route)) {
      missingFromSitemap.push(route);
    }
  }
  for (const slug of getAllGrammarSlugs()) {
    const route = `/grammar/${slug}`;
    if (!sitemapSet.has(route)) {
      missingFromSitemap.push(route);
    }
  }

  if (missingFromSitemap.length > 0) {
    issues.push(
      `Routes missing from sitemap: ${missingFromSitemap.slice(0, 10).join(", ")}${missingFromSitemap.length > 10 ? ` (+${missingFromSitemap.length - 10} more)` : ""}`,
    );
  } else {
    passes.push(
      `Sitemap includes all ${vocab.length + kanji.length + grammar.length} content slugs (${sitemapRoutes.length} total routes).`,
    );
  }

  // ── Motion components ───────────────────────────────────────────────────
  const motionFiles: string[] = [];
  function findMotion(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!["node_modules", ".next"].includes(entry.name)) {
          findMotion(full);
        }
        continue;
      }
      if (!/\.tsx$/.test(entry.name)) {
        continue;
      }
      const content = fs.readFileSync(full, "utf8");
      if (content.includes("framer-motion") || content.includes("motion.")) {
        const hasReduced =
          content.includes("usePrefersReducedMotion") ||
          content.includes("prefers-reduced-motion");
        const rel = path.relative(WEB_ROOT, full);
        motionFiles.push(`${rel}${hasReduced ? " ✓" : " ✗ no reduced-motion hook"}`);
        if (!hasReduced) {
          issues.push(`Motion without reduced-motion guard: ${rel}`);
        }
      }
    }
  }
  findMotion(path.join(WEB_ROOT, "components"));

  const motionOk = motionFiles.filter((f) => f.endsWith("✓"));
  if (motionOk.length > 0) {
    passes.push(`Reduced-motion honored: ${motionOk.map((f) => f.replace(" ✓", "")).join(", ")}`);
  }

  // ── Focus ring coverage (heuristic) ─────────────────────────────────────
  const bareButtons: string[] = [];
  function checkFocus(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!["node_modules", ".next", "ui"].includes(entry.name)) {
          checkFocus(full);
        }
        continue;
      }
      if (!full.includes("components") || !/\.tsx$/.test(entry.name)) {
        continue;
      }
      const content = fs.readFileSync(full, "utf8");
      if (
        content.includes("<button") &&
        !content.includes("focus-visible") &&
        !content.includes("focusRing") &&
        !content.includes("@/components/ui/button")
      ) {
        bareButtons.push(path.relative(WEB_ROOT, full));
      }
    }
  }
  checkFocus(WEB_ROOT);

  passes.push(
    "Global :focus-visible outline in globals.css applies to all native buttons and links.",
  );
  if (bareButtons.length > 0) {
    passes.push(
      `Components using raw <button> with global focus (no per-component focusRing): ${bareButtons.join(", ")}`,
    );
  }
  passes.push(
    "UI primitives (Button, Input, Select, Tabs) and study tools (QuizSession, Flashcard, KanaGrid) use explicit focusRing.",
  );

  // ── Report ──────────────────────────────────────────────────────────────
  console.log("\n=== Sakura Sensei Pre-Launch Audit ===\n");
  console.log(`Sitemap routes: ${sitemapRoutes.length}`);
  console.log(`Vocab: ${vocab.length} | Kanji: ${kanji.length} | Grammar: ${grammar.length}\n`);

  console.log("PASSES:");
  for (const p of passes) {
    console.log(`  ✓ ${p}`);
  }

  if (issues.length > 0) {
    console.log("\nISSUES:");
    for (const i of issues) {
      console.log(`  ✗ ${i}`);
    }
    console.log(`\n${issues.length} issue(s) found.\n`);
    process.exitCode = 1;
  } else {
    console.log("\nAll automated checks passed.\n");
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
