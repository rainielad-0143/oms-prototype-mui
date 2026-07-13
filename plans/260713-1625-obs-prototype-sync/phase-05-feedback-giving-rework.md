# Phase 05 — Feedback (Leader Giving) Rework

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md) (decision 4)
- Prototype commit `ff9a9e1`; AI-insights pattern from `389530f`
- Depends on: phase 03 (new Objective, `managerPercent` write, caps), phase 04 (not required unless period browsing added — feedback evaluates CURRENT period only).

## Overview
- **Priority:** High.
- **Status:** pending
- **Description:** Replace the single "Final score + Your Feedback + Finalize" flow with a per-objective evaluation list. For each of the selected member's CURRENT-period objectives (grouped org/personal): a manager % input + comment input + Save/Update button per row. Saving sets `managerPercent`/`managerComment` (locking the self side). Add "+ Organization Objective" (cap 3). AI Insights stays on-demand, re-derived from selfPercent/selfReport. Roster badges become counts.

## Key Insights
- **Decision 4:** the finalScore Finalize flow is GONE. `received-eval-card.tsx` and `feedback-history.tsx` are removed (in phase 08 verification, or here once unreferenced).
- Saving a row is the mechanism that LOCKS the employee's self-assessment (phase 03 `isSelfEditable`).
- Feedback operates on CURRENT period only (`period === PERIOD`).
- AI Insights: unchanged interaction pattern (button-triggered, data-only fact summary, NO auto-drafted feedback) — only its input source changes to selfPercent/selfReport.

## Requirements
- Functional:
  - Select member → show their current-period objectives grouped org/personal.
  - Per objective row: manager % input (0–100, prefilled from `managerPercent`), comment input (prefilled from `managerComment`), Save/Update button. Save → set fields on that objective + toast; row reflects evaluated state.
  - "+ Organization Objective" action assigns a NEW org objective to the member; disabled at `LIMITS.organization` (3). Uses category `organization`, current period, `managerPercent` may be set immediately or left null per prototype.
  - AI Insights button → data-only summary derived from `selfPercent`/`selfReport` of the member's current objectives (no drafted feedback text).
  - Roster status badges (`team-list.tsx`): "No objectives" / "Not started" / "{n}/{total} evaluated" / "Complete", where evaluated = `managerPercent != null`, total = member's current-period objectives, Complete = all evaluated (and total>0).
- Non-functional: reuse row shell from `analytics/objective-progress-rows.tsx` as base; reuse `app-dialog.tsx`/`useToast`, `section-card.tsx`, `status-chip.tsx`/`badge.tsx`.

## Architecture
Data flow:
- Input: selected member name; member's current-period objectives (via phase-03 selectors).
- Transform (evaluate): row Save writes `managerPercent`/`managerComment` to the objective in `lib/data/objectives.ts`; recompute roster badge counts.
- Transform (add org): create org objective (cap-checked via `canAddOrganization`).
- Transform (AI): derive fact summary from selfPercent/selfReport (via `lib/data/feedback-insights.ts`).
- Exit: updated objectives (self side now locked), refreshed badges, on-demand insight text.

## Related Code Files
**Modify:**
- `app/(dashboard)/feedback/page.tsx` — orchestrate member select + per-objective eval list + add-org action; remove Finalize flow.
- `app/components/feedback/feedback-editor.tsx` — REPLACE finalScore/Your-Feedback/Finalize UI with per-objective eval rows (base on `objective-progress-rows.tsx` row shell). Add "+ Organization Objective".
- `app/components/feedback/member-objectives.tsx` — render grouped org/personal current-period objectives with eval controls.
- `app/components/feedback/team-list.tsx` — replace single score/status badge with count badges.
- `lib/data/feedback-insights.ts` — re-derive AI insight inputs from selfPercent/selfReport (drop progress/status).
- `lib/data/objectives.ts` — org-objective add mutator + managerPercent/comment setter (may already exist from phase 03).
- `lib/data/selectors.ts` — `canAddOrganization`, evaluated-count selectors.

**Remove (per decision 4, confirm unreferenced first — finalize in phase 08):**
- `app/components/feedback/received-eval-card.tsx`
- `app/components/feedback/feedback-history.tsx`

**Unaffected:** `app/components/feedback/schedule-card.tsx`.

## Implementation Steps
1. Build per-objective eval row (adapt `objective-progress-rows.tsx`): title + self% (read) + manager % input + comment + Save/Update.
2. Group member objectives org/personal (current period) in `member-objectives.tsx`.
3. Wire Save → set `managerPercent`/`managerComment`; toast; confirm self-lock takes effect (phase 03 `isSelfEditable`).
4. Add "+ Organization Objective" (cap 3, disabled at cap) → create org objective for member.
5. Update `team-list.tsx` badges to count logic.
6. Re-derive `feedback-insights.ts` from selfPercent/selfReport; keep button-triggered, data-only.
7. Remove Finalize flow + delete `received-eval-card.tsx`/`feedback-history.tsx` references (component deletion verified in phase 08).
8. Coordinated typecheck/build (part of phase-03 green boundary).

## Todo List
- [ ] Per-objective eval row (manager % + comment + Save)
- [ ] Grouped org/personal current-period list
- [ ] Save writes managerPercent/comment + locks self
- [ ] "+ Organization Objective" (cap 3)
- [ ] Roster count badges in team-list
- [ ] AI Insights re-derived from selfPercent/selfReport (still on-demand, data-only)
- [ ] Remove Finalize flow; drop received-eval-card/feedback-history refs
- [ ] Build green

## Success Criteria
- Feedback shows per-objective eval rows grouped org/personal for current period.
- Saving a row sets managerPercent/comment and locks that employee's self-assessment.
- "+ Organization Objective" disabled at 3.
- Roster badges show counts ("{n}/{total} evaluated" / "Complete" / "Not started" / "No objectives").
- AI Insights still button-triggered, data-only, sourced from selfPercent/selfReport.
- No finalScore/Finalize UI remains.

## Risk Assessment
- **High / Med:** self-lock and manager-eval must agree on the same `managerPercent` source — divergence lets an employee edit an evaluated objective. Mitigation: single field, single `isSelfEditable` helper (phase 03); test evaluate→self-readonly.
- **Med / Med:** AI Insights accidentally re-introduces auto-drafted feedback. Mitigation: keep it strictly fact-summary; no strengths/improvements generation (that model is removed).
- **Med / Low:** badge counts miscount across periods. Mitigation: count only `period===PERIOD` objectives.
- **Low:** deleting components still imported somewhere → build break. Mitigation: grep before delete (phase 08).

## Security Considerations
Mock data; role gating for leader view unchanged (topbar role). Cap = UI parity, not security.

## Next Steps
Depends on 03 (+04 if period browsing added). Feeds phase 08 cleanup (component deletions).
