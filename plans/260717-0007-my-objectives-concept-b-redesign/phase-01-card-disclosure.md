# Phase 01 — Card disclosure + a11y

**File:** `app/components/objectives/objective-assessment-card.tsx` (modify in place).

## Goal
Make each objective card collapsible with a compact, scannable summary; detail stays feature-identical
but is disclosed on demand. Fix interactive emoji controls.

## Changes
1. Add props: `expanded: boolean`, `onToggleExpanded: () => void` (controlled by page). Keep all
   existing props/behavior.
2. Header (SectionCard `action`): keep status `Badge`; add an expand `IconButton`
   (`ExpandMore`, rotates when open, `aria-label`/`aria-expanded`). Replace archive `🗄` emoji button
   with `IconButton` + `ArchiveOutlinedIcon` + `aria-label="Archive this objective"` + tooltip.
3. Always-visible summary line (when collapsed AND expanded): status text (`selfSummary`/`mgrSummary`
   condensed) + achieved %; if `canEdit` and needs action, show a primary **Evaluate** button
   (`EditIcon` startIcon) in the summary so the main action isn't buried.
4. Wrap the existing detail `Stack` (description, Self/Manager accordions, Proof, Evidence, dialog)
   in `<Collapse in={expanded} unmountOnExit>`. Self-Eval accordion: change `defaultExpanded`→ keep
   expanded on first open is fine; detail only renders when row expanded.
5. Keep `SelfEvalDialog` mounted regardless of collapse (Evaluate button opens it directly without
   needing to expand the row).

## Out of scope
- No changes to dialog internals, KR/proof/evidence logic, or props consumed by other pages.

## Done when
- Card renders compact by default, expands to the current full detail, Evaluate works from summary,
  no emoji `<button>`s remain, `tsc`/`eslint` clean.
