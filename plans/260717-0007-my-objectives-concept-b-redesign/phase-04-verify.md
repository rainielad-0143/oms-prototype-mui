# Phase 04 — Verify

- `npx tsc --noEmit` — no type errors.
- `npx next lint` (or `npx eslint`) on changed files — clean.
- `npx next build` — compiles.
- Manual visual sanity (reason through): collapse/expand, Evaluate from summary, attention jump,
  stepper states (empty vs partial vs complete), responsive header on `xs`, 4 theme variants unaffected
  (only theme tokens used).

## Done when
All three commands pass and feature parity confirmed.
