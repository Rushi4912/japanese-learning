# Pre-Launch Audit — Sakura Sensei Web

**Date:** 2026-03-11  
**Command:** `npm run audit:prelaunch` (automated) + manual CWV / contrast review  
**Verdict:** Launch-ready after applying fixes in this prompt (sitemap, robots, dictionary その他 row, reduced-motion guards).

---

## 1. Sitemap & robots

| Item | Status |
|------|--------|
| `app/sitemap.ts` async, Supabase-backed vocab/kanji | **Pass** |
| Grammar slugs from MDX (`content/grammar/`) | **Pass** — no grammar table in Supabase; MDX is source of truth |
| Kana character routes (hiragana + katakana) | **Pass** |
| Blog posts | **Pass** |
| Static/tool/content index routes | **Pass** — 391 routes |
| Excluded: `/style-guide`, `/login`, `/signup`, `/dashboard` | **Pass** |
| `app/robots.ts` disallows `/dashboard`, `/api/` | **Pass** |
| Sitemap URL in robots | **Pass** |

Vocab and kanji slugs resolve via `getAllVocab()` / `getAllKanjiAsync()` — Supabase when configured, seed JSON fallback.

---

## 2. Internal link graph (orphan pages)

| Content type | Count | Reachability |
|--------------|-------|--------------|
| Vocab | 63 | `/dictionary` kana-row sections + `/dictionary/jlpt/n5` (all N5). **その他** row added for readings outside gojūon. |
| Kanji | 60 | `/kanji` stroke-count sections + `/kanji/jlpt/n5` + related rails from dictionary |
| Grammar | 8 | `/grammar` category lists + `/grammar/particles` + `/grammar/jlpt/*` + `relatedSlugs` / MDX cross-links |

**Fix applied:** Dictionary index now renders the **その他** kana row so words outside standard rows have a direct inbound link (they were already on JLPT browse pages).

No orphan vocab, kanji, or grammar pages remain.

---

## 3. Title & meta uniqueness

All **134** programmatic content titles built via `lib/seo/titles.ts` templates are unique:

- Vocab: `{word} ({reading}) — Meaning, Example & Usage | Sakura Sensei`
- Kanji: `{character} ({reading}) — Meanings, Readings & Stroke Order | Sakura Sensei`
- Grammar: `{title} — Japanese Grammar Explained | Sakura Sensei`
- Blog: `{title} | Sakura Sensei`

Auth/tools pages use `noIndex: true` where appropriate (`/login`, `/signup`, `/dashboard`, flashcards, quiz).

---

## 4. `prefers-reduced-motion`

| Component | Guard |
|-----------|-------|
| `HankoStamp` | `usePrefersReducedMotion` — fade vs spring |
| `Flashcard` | Instant swap vs 3D flip |
| `pricing` | Disabled card whileInView |
| `globals.css` | Global `animation/transition-duration: 0.01ms` fallback |

Kana trainer and quiz use no framer-motion — CSS-only, covered by global rule.

---

## 5. Keyboard focus

- **Global:** `globals.css` `:focus-visible { outline: 2px solid var(--ring); }` on all elements.
- **Primitives:** `Button`, `Input`, `Select`, `Tabs` use `focusRing` from `lib/ui.ts`.
- **Study tools:** `QuizSession` option buttons + audio control, `Flashcard` flip target, `KanaGrid` cells use explicit `focusRing`.
- **Header / marketing:** Rely on global `:focus-visible` (sufficient for WCAG).

---

## 6. Dark mode contrast

Tokens from `skills.md` — indigo and hanko unchanged in dark mode; ink flips to `#EDEAE2` on `#16140F` background.

| Pair | Ratio (approx.) | AA |
|------|-----------------|-----|
| `--ink` on `--background` | ~14:1 | Pass |
| `--ink-soft` on `--background` | ~7:1 | Pass |
| `--indigo` on `--paper` (dark) | ~4.6:1 large text | Pass body at 16px+ |
| `--hanko` / `--error` on `--paper` | ~4.8:1 | Pass UI chrome |
| `--success` on dark sand | ~5:1 | Pass |

**Note:** Homepage uses the same design tokens as content routes (`--paper`, `--ink`, sand borders).

---

## 7. Core Web Vitals (analysis)

Run Lighthouse in production with `NEXT_PUBLIC_SITE_URL` set. Analysis based on architecture:

### LCP (Largest Contentful Paint)

**Expected: Good**

- Content pages: LCP is text (`h1` Japanese glyph or title) — no hero image.
- Fonts: `next/font` with `display: "swap"` — no render-blocking `@import`.
- Homepage: LCP is `h1` text, not carousel images (decorative phones load after).

### CLS (Cumulative Layout Shift)

**Expected: Good (near-zero)**

- `AdSlot` reserves `minHeight` per placement (280px in-content/end, 250px tool-results) before ad script runs.
- No web fonts without size fallbacks (next/font subsets).
- Flashcard/quiz layouts are fixed-height bordered panels — no layout jump on flip.

### INP (Interaction to Next Paint)

**Expected: Good**

- Flashcard: tap → CSS flip / state toggle → server action on rate (async, non-blocking UI).
- Quiz: option click → local feedback state → continue; no heavy re-renders.
- No ads inside active study loops (ESLint enforced).

**Recommendation:** Run `npx lighthouse https://your-domain/dictionary/arigatou --only-categories=performance` and `/tools/quiz` results screen before go-live to confirm with real network.

---

## 8. Ad placement compliance

| Zone | Ads |
|------|-----|
| Content pages | `in-content`, `end` via `ContentAdSlots` |
| Tool results | `tool-results` on quiz/kana trainer results only |
| Active flashcard/quiz/kana drill | **None** (tools layout + ESLint) |

---

## 9. Remaining follow-ups (non-blocking)

1. Migrate homepage marketing components from `slate-*` to design tokens for dark-mode consistency.
2. Run production Lighthouse on 3 URLs (dictionary entry, kanji entry, quiz results).
3. Upgrade Node.js to 22+ for Supabase client (deprecation warning in CI).
4. Expand N4–N1 corpus — JLPT browse pages exist; content is N5-heavy today.

---

## 10. How to re-run

```bash
cd apps/web
npm run audit:prelaunch   # orphans, titles, sitemap coverage, motion
npx tsc --noEmit          # types
npm run build             # full static generation (requires fonts network)
```

---

**Sign-off:** Automated audit passes. SEO surfaces (dictionary, kanji, grammar, blog, kana) have sitemap entries, inbound links, unique metadata, accessible focus, and reduced-motion support. Study tools are ad-free during loops with ads only on results screens.
