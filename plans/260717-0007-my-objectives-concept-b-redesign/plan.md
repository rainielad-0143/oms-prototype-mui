# My Objectives — Concept B Redesign (Guided, Task-Oriented)

Redesign **only** the My Objectives page (`app/(dashboard)/objectives/page.tsx`) into a guided,
progressive-disclosure experience. No business-logic changes; full feature parity; reuse the
design system (`lib/theme`, `lib/theme/components`, existing `ui/` components).

## Decisions (locked)
- Guidance header: **MUI Stepper** (Mission → Org → Personal → Self-assess → Manager).
- Disclosure: **all objectives collapsed by default**; a **"Needs your attention"** callout on top
  lists objectives missing self-assessment / required proof and jumps to them.
- Overall Score: **relocated below objectives** (summary, not headline).
- Fold Concept-A wins in: replace interactive emoji controls with MUI icons + aria-labels; responsive header fixes.

## Constraints
- Do NOT change: session provider, selectors, `objective-status.ts`, dialogs' behavior, data model.
- Step/attention state is **derived from existing helpers** (`objAchieved`, `isSelfEditable`,
  `selfNeverEvaluated`, `requiresProof`/`proofs`) — presentation only.
- Verify with `next build` + `tsc` + `eslint` (dev server won't stay up in this WSL repo).

## Phases
- [x] **Phase 01** — Disclosure + a11y in `ObjectiveAssessmentCard` (collapsible, controlled `expanded`; MUI icons). → `phase-01-card-disclosure.md`
- [x] **Phase 02** — New reusables: `PeriodStepper` + `ObjectivesAttentionPanel`. → `phase-02-guidance-components.md`
- [x] **Phase 03** — Page integration + hierarchy (stepper, attention, collapsed rows, relocate score, responsive). → `phase-03-page-integration.md`
- [x] **Phase 04** — Verify: `tsc --noEmit`, `eslint`, `next build` all pass. → `phase-04-verify.md`

## Files
- Modify: `app/(dashboard)/objectives/page.tsx`, `app/components/objectives/objective-assessment-card.tsx`
- Create: `app/components/ui/period-stepper.tsx`, `app/components/objectives/objectives-attention-panel.tsx`
- Reuse: `SectionCard`, `DashboardCard`, `StatusChip`, `Badge`, `ScoreCard`, MUI `Stepper`/`Collapse`.
