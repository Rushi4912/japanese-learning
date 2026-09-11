# Sakura Sensei — Design & Engineering Constitution
Read this before touching any file. Every numbered prompt assumes you already know this.

## Product model
Ad-supported, SEO-first Japanese learning site. Content pages (dictionary/kanji/grammar/blog)
are the traffic engine. Tools (flashcards/quiz/kana trainer) are the retention engine.
Every content page must stand alone: someone lands cold from Google, gets their answer,
and either leaves satisfied or clicks one level deeper.

## Design tokens — do not deviate without asking
--paper #F7F5F0   --ink #1E1B16   --ink-soft #5A5548
--indigo #2B4570  --indigo-deep #1A2E4A
--hanko #B23A2F (doubles as --error — one red in the whole palette, on purpose)
--sand #E8E2D4    --success #3F7D4C
Dark mode: --ink becomes #EDEAE2 on a #16140F background. Indigo and hanko stay as-is.

## Type
Display (h1/h2 only, never body): Fraunces.
Body/UI: Inter.
Japanese: next/font, Noto Sans JP, subsetted. Never let Japanese text fall back to a system CJK font.
Scale: 14 / 16 / 18 / 24 / 32 / 48. Japanese glyphs run ~10–15% larger than equivalent Latin at the same tier.
Body copy line length under 80 characters. Reading column ~850px.

## Banned — these are the fingerprints of a generated site, not choices. Don't do them here.
- Warm cream background + terracotta/clay accent (~#D97757). We have washi + indigo + one red. Never that palette.
- Tracked-out ALL-CAPS "eyebrow" labels above headings.
- Meta strings joined with middle dots ("A · B · C").
- Identical rounded cards with the same soft grey box-shadow regardless of hierarchy. Use --sand fills and borders, not shadows.
- "→" appended to every link or button by default.
- 01 / 02 / 03 numbered badges unless the content is genuinely a sequence.
- Fade-and-slide-up-on-scroll applied to every section. One deliberate motion moment per page, max.
- Monospace type for labels "because it looks technical."
The hanko stamp (see Prompt 5) is the *only* place this site gets showy. Everywhere else: restrained.

## Hard floor on every task, no exceptions
- Respect prefers-reduced-motion.
- Visible keyboard focus on every interactive element.
- WCAG AA contrast minimum, both color modes.
- Mobile-first — check 375px before anything wider.
- Real Japanese content only. Never lorem ipsum. Never guess a reading/meaning — flag uncertainty instead of inventing it.
- TypeScript strict, no `any`.
- Programmatic pages (dictionary/kanji/kana char pages) use generateStaticParams + ISR revalidation,
  never force-dynamic. Thousands of indexable pages should not mean thousands of live DB hits per request.
- Ads never render inside an active study/quiz loop. Ads never sit above the fold on first paint.

## URL decision (resolve before Prompt 7)
The brief shows both /dictionary/ありがとう and a romaji slug as options. Pick ONE: romaji slugs
(/dictionary/arigatou) for safe encoding and shareable links, with the kana/kanji form as the
on-page <h1> and in JSON-LD. Do not mix strategies across route segments.