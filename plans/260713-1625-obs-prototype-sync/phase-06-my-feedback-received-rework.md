# Phase 06 — My Feedback (Received) Rework

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md) (decision 4)
- Prototype commit `ff9a9e1`
- Depends on: phase 03 (new Objective, self/manager fields), phase 04 (period selector).

## Overview
- **Priority:** High.
- **Status:** pending
- **Description:** Rebuild the received-feedback page. Add the period selector (own local state, independent of My Objectives). For the viewed period, list the employee's own objectives as cards: title + org/personal tag, "Self {n}%" (+ "Manager {n}%" once evaluated), Evaluated/Pending badge, and either manager comment or "Awaiting your leader's evaluation." Remove the single finalScore card, Acknowledge button, and strengths/improvements columns.

## Key Insights
- **Decision 4:** legacy received-evaluation model fully removed — no finalScore card, no Acknowledge, no strengths/improvements.
- Period selector here has its OWN local `viewedPeriod` state, independent from My Objectives (phase 04 contract).
- Past periods → read-only banner; this page is read-only anyway (employee views received feedback), so selector "New half-year" is NOT shown here (that action lives on My Objectives). Confirm: show selector for browsing only.
- "Evaluated" = `managerPercent != null`.

## Requirements
- Functional:
  - Mount period selector (browse-only: `canStartNew=false`), own local state.
  - List current-viewed-period objectives owned by current user as cards:
    - Title + org/personal tag (`tag.tsx`).
    - "Self {selfPercent}%"; if `managerPercent != null` also "Manager {managerPercent}%".
    - Badge: Evaluated (managerPercent set) / Pending.
    - Body: `managerComment` if evaluated, else "Awaiting your leader's evaluation."
  - Past period → read-only banner (consistent with My Objectives).
- Non-functional: reuse `section-card.tsx`, `tag.tsx`, `badge.tsx`/`status-chip.tsx`, `period-selector.tsx`.

## Architecture
Data flow:
- Input: current user (via `lib/data/current-user.ts`/`use-current-user`), `viewedPeriod` (local), objectives (phase-03 selectors filtered by owner + period).
- Transform: map each objective → received card (self/manager %, evaluated badge, comment/awaiting text).
- Exit: rendered card list; selector `onChange` updates local viewed period only.

## Related Code Files
**Modify / rebuild:**
- `app/(dashboard)/my-feedback/page.tsx` — full rebuild per section F: period selector + objective card list. Remove finalScore card / Acknowledge / strengths-improvements.

**Reuse:**
- `app/components/ui/period-selector.tsx` (phase 04), `section-card.tsx`, `tag.tsx`, `badge.tsx`/`status-chip.tsx`.
- `lib/data/selectors.ts` — `objectivesByOwner(currentUser, viewedPeriod)`.

**Remove (per decision 4 — coordinate with phase 05/08):**
- Any import of `received-eval-card.tsx` / `feedback-history.tsx` / `RECEIVED_EVALUATIONS`.

## Implementation Steps
1. Rebuild `my-feedback/page.tsx`: local `viewedPeriod` state (default `PERIOD`), mount `period-selector` browse-only.
2. Fetch current user's objectives for `viewedPeriod` via selector.
3. Render card per objective: title + tag, Self%/Manager%, Evaluated/Pending badge, comment or "Awaiting your leader's evaluation."
4. Add past-period read-only banner when `viewedPeriod !== PERIOD`.
5. Remove all legacy finalScore/Acknowledge/strengths-improvements UI + data refs.
6. Coordinated typecheck/build.

## Todo List
- [ ] Rebuild my-feedback page with local period state
- [ ] Mount period-selector (browse-only)
- [ ] Objective cards (Self%/Manager%, Evaluated/Pending, comment/awaiting)
- [ ] Past-period read-only banner
- [ ] Remove finalScore card / Acknowledge / strengths-improvements + data refs
- [ ] Build green

## Success Criteria
- Page shows period selector with its own state (browsing here does not change My Objectives' period).
- Each objective card shows Self% always, Manager% + comment only when evaluated, else "Awaiting your leader's evaluation."
- No finalScore card, no Acknowledge button, no strengths/improvements.
- Past periods read-only.

## Risk Assessment
- **Med / Med:** shared vs independent period state confusion (this page's selector must not affect Objectives page). Mitigation: separate local state per phase-04 controlled contract; verify by browsing both pages.
- **Med / Low:** referencing removed `RECEIVED_EVALUATIONS` → build break. Mitigation: grep + remove refs; final sweep phase 08.
- **Low:** current-user resolution mismatch (owner name vs initials). Mitigation: match objective `owner` to current-user `name` consistently.

## Security Considerations
Employee sees only own objectives — filter strictly by current-user owner. Mock data, no real PII.

## Next Steps
Depends on 03 + 04. Feeds phase 08 cleanup.
