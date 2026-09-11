# Study loop components

Components in this directory implement **active** study sessions (flashcard loops, live quizzes, kana drills).

## Ad placement restriction

`AdSlot` must **never** be imported here or in any active session route.

Ads are allowed only on:

- Content pages (dictionary, kanji, grammar, blog)
- Tool **landing** pages
- Tool **results** screens (use `placement="tool-results"`)

ESLint enforces this via `no-restricted-imports` on paths matching `components/study/**` and `**/session/**`.
