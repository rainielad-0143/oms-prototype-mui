# Phase 03 — Page integration + hierarchy

**File:** `app/(dashboard)/objectives/page.tsx` (modify in place).

## Derivations (presentation only; reuse existing helpers)
- `expandedIds: Set<number>` state (all collapsed by default). `toggleExpanded(id)`, `expand(id)`.
- Per-objective refs (or `id`-based DOM ids) for scroll-into-view on jump.
- **Attention items** (current period only): for each `o` in `mine` where `isSelfEditable(o, period)`:
  - if `selfNeverEvaluated(o)` → reason "Self-assessment not started"
  - else if `o.requiresProof && o.proofs.length === 0` → reason "Proof of output required"
- **Steps** (booleans):
  1. Mission — `mission.trim() !== ""`
  2. Organization — `org.length > 0`
  3. Personal — `personal.length > 0`
  4. Self-assess & proof — `mine` editable ones all self-assessed + proof satisfied (attention empty)
  5. Manager — `mine.length > 0 && mine.every(evaluated)`
  - `activeStep` = first false; only render stepper for the **current** period.

## Layout (top → bottom)
1. `PeriodSelector` (unchanged) + closed-period notice.
2. `PeriodStepper` (current period only).
3. `ObjectivesAttentionPanel` (current period only; hidden when empty) — `onJump` = expand + scroll.
4. Mission Statement `SectionCard` — replace `✎ Edit` text-emoji with `EditIcon` button.
5. Organization Objectives section — collapsed rows (pass `expanded`/`onToggleExpanded`).
6. Personal Objectives section — heading row responsive (`flexWrap`, Add button wraps on `xs`);
   collapsed rows.
7. Archived (unchanged; keep expand semantics).
8. **`ScoreCard`** moved here (below objectives) as the summary footer.
9. Dialogs (unchanged).

## Out of scope
- No changes to session provider, selectors, dialogs, or other pages.

## Done when
- Page matches layout above, collapse + jump work, feature parity holds, build/tsc/eslint clean.
