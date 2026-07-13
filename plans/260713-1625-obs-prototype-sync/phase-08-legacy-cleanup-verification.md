# Phase 08 — Legacy Cleanup Verification Pass

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md) (decision 4)
- Depends on: phases 03, 05, 06, 07 (all consumers migrated).

## Overview
- **Priority:** Medium.
- **Status:** pending
- **Description:** Final sweep confirming the legacy overall-score review model and dropped Objective fields are fully removed, with no dangling references, dead types, dead mock data, or unused components. This phase deletes nothing new conceptually — it verifies and finishes the removals started in 03/05/06.

## Key Insights
- **Decision 4:** legacy review model removed fully. This phase is the guardrail that the build isn't merely green via unused-but-present dead code.
- Deletion order matters: remove references first (done in 03/05/06), then delete the files/types last here to avoid mid-pass breakage.

## Requirements
- Functional: zero references remain to removed symbols; unused files deleted; build + typecheck green.
- Targets to remove / verify removed:
  - Types (`lib/types.ts`): `ManagerReview`, `EvaluationHistoryEntry`, `ReceivedEvaluation`, `TeamEvaluation` (verify: `TeamEvaluation` status-counting — confirm whether adapted for roster counts in phase 05 or removed; keep only if still used). Old `Objective` fields already gone (phase 03).
  - Mock data (`lib/data/evaluations.ts`): `RECEIVED_EVALUATIONS` and any `finalScore`-based records removed. KEEP/adapt `TEAM_EVALUATIONS` status counting; KEEP `SCHEDULED_EVALUATIONS`/`GOOGLE_CAL` (unrelated).
  - Components: `app/components/feedback/received-eval-card.tsx`, `app/components/feedback/feedback-history.tsx` deleted.
  - Any `finalScore`/`aiScore`/`strengths`/`improvements`/`Acknowledge`/`Finalize` UI strings/handlers gone.

## Architecture
Verification flow: grep removed symbols across `app/` + `lib/` → expect zero hits → delete now-unreferenced files → rebuild.

## Related Code Files
**Modify:**
- `lib/types.ts` — delete dead types confirmed unused.
- `lib/data/evaluations.ts` — remove `RECEIVED_EVALUATIONS`/finalScore records; keep TEAM_EVALUATIONS (adapted)/SCHEDULED_EVALUATIONS/GOOGLE_CAL.
- `lib/data/index.ts` — drop removed exports.

**Delete:**
- `app/components/feedback/received-eval-card.tsx`
- `app/components/feedback/feedback-history.tsx`

## Implementation Steps
1. Grep each removed symbol: `RECEIVED_EVALUATIONS`, `finalScore`, `aiScore`, `ManagerReview`, `EvaluationHistoryEntry`, `ReceivedEvaluation`, `strengths`, `improvements`, `Acknowledge`, `Finalize`, and old Objective fields `weight/target/criteria/progress` (as Objective props). Expect zero remaining consumers.
2. For any remaining hit, fix in the owning phase's files (do not leave partial).
3. Decide `TeamEvaluation`: if phase 05 roster badges reuse it → keep (adapted to counts); else delete.
4. Delete `received-eval-card.tsx` + `feedback-history.tsx` (confirm no imports).
5. Remove dead exports from `lib/data/index.ts` and dead types from `lib/types.ts`.
6. Full `next build` + typecheck; run any existing tests.
7. Delegate to `reviewer` (and `tester` if tests exist) after this pass.

## Todo List
- [ ] Grep all removed symbols → zero hits
- [ ] Remove `RECEIVED_EVALUATIONS`/finalScore records (keep TEAM/SCHEDULED/GOOGLE_CAL)
- [ ] Resolve `TeamEvaluation` keep-or-delete
- [ ] Delete received-eval-card.tsx + feedback-history.tsx
- [ ] Remove dead types + dead index exports
- [ ] Full build + typecheck green
- [ ] Reviewer/tester handoff

## Success Criteria
- Grep for every removed symbol returns zero references.
- `received-eval-card.tsx` and `feedback-history.tsx` deleted.
- `RECEIVED_EVALUATIONS` and finalScore records gone; TEAM/SCHEDULED/GOOGLE_CAL intact.
- Full project build + typecheck green; existing tests pass.

## Risk Assessment
- **Med / Med:** deleting a still-imported file → build break. Mitigation: grep imports before delete; delete last.
- **Med / Low:** removing `TeamEvaluation` that phase 05 actually reuses. Mitigation: explicit keep/delete decision in step 3 based on phase-05 outcome.
- **Low:** accidentally removing unrelated `SCHEDULED_EVALUATIONS`/`GOOGLE_CAL`. Mitigation: scope removal to finalScore/received-eval symbols only.

## Security Considerations
None. Dead-code removal only.

## Next Steps
Final phase. On green: hand to `reviewer` then `tester`; update `docs/project-changelog.md` with the OBS sync entry.
