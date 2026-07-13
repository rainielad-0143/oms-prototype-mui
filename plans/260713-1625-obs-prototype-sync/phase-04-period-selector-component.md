# Phase 04 — Shared Half-Year Period Selector Component

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md)
- Prototype commit `ff9a9e1` (half-year history)
- Depends on: phase 03 (`PERIOD`/`PERIODS` constants).

## Overview
- **Priority:** High — reusable primitive needed by phases 03 (Objectives), 05, 06.
- **Status:** pending
- **Description:** New reusable component: "Viewing" label + `‹` stepper + `<select>` of PERIODS (current flagged "· current") + `›` stepper + optional "+ New half-year" button with confirm dialog. Two independent usages (My Objectives, My Feedback) each keep their own locally-viewed period state, both reading shared `PERIODS`/`PERIOD`.

## Key Insights
- Component is CONTROLLED: parent owns `viewedPeriod` state; component emits `onChange`. This keeps the two usages independent (browsing history in one does not affect the other).
- "+ New half-year" only shown/enabled on the LATEST period, and disabled (with tooltip) when the current period has zero objectives for the user.
- Confirming "New half-year" mutates SHARED source: prepends next label to `PERIODS`, updates `PERIOD` → new current. Both usages see the new period on next read.
- Reuse `app-dialog.tsx` (+ `useToast`) for the confirm dialog and toast.

## Requirements
- Functional:
  - Props: `{ periods: string[]; current: string; value: string; onChange(p: string): void; canStartNew?: boolean; onStartNew?(next: string): void; startNewDisabledReason?: string }`.
  - Render: "Viewing" label; `‹` IconButton (disabled when `value` is oldest = last in newest-first array); MUI `Select` listing periods, current one labeled `"{p} · current"`; `›` IconButton (disabled when `value` is newest = first).
  - "+ New half-year" button: shown only when `value === current === periods[0]` (latest); disabled with tooltip `startNewDisabledReason` when current period has zero objectives for user.
  - Click "New half-year" → confirm dialog: "Start {next}? This opens a blank objective template for {next} and closes {current} — it becomes read-only history." Confirm → `onStartNew(next)`.
  - Next label derivation: `"YYYY-2nd"` → next `"(YYYY+1)-1st"`; `"YYYY-1st"` → `"YYYY-2nd"`.
- Non-functional: no new deps; MUI Select + IconButton + existing dialog; keyboard accessible steppers.

## Architecture
Data flow:
- Input: parent-owned `viewedPeriod`, shared `PERIODS`/`PERIOD`, per-user objective counts (for `canStartNew`).
- Transform: stepper computes neighbor index; select sets value directly; "New half-year" computes `next` label and calls `onStartNew`.
- Exit: `onChange(period)` (browse) / `onStartNew(next)` (mutates shared PERIODS/PERIOD in parent's data layer).
- Two mounts, two independent `viewedPeriod` states, one shared PERIODS source.

## Related Code Files
**Create:**
- `app/components/ui/period-selector.tsx` — the component (compose Select + 2 IconButtons + confirm Dialog via `app-dialog.tsx`).

**Read for context / reuse:**
- `app/components/ui/app-dialog.tsx` (+ `useToast`) — dialog + toast patterns.
- `lib/data/objectives.ts` — `PERIOD`, `PERIODS`, and a `startNewPeriod(next)` mutator (add here in phase 03 or here).

**Consumers wired in their own phases:**
- `app/(dashboard)/objectives/page.tsx` (phase 03) — mount with My Objectives period state.
- `app/(dashboard)/my-feedback/page.tsx` (phase 06) — mount with independent period state.

## Implementation Steps
1. Build `period-selector.tsx` controlled component per props above.
2. Implement `nextPeriodLabel(current)` helper (2nd→next-year 1st; 1st→same-year 2nd).
3. Wire stepper enable/disable from index in `periods` (newest-first).
4. Add confirm dialog via `app-dialog.tsx`; on confirm call `onStartNew(next)`.
5. Add `startNewPeriod(next)` mutator in `lib/data/objectives.ts` (prepend to PERIODS, set PERIOD=next) — call from parent's `onStartNew`.
6. Past-period read-only banner is rendered by the PARENT page (component just reports value); document contract.
7. Typecheck.

## Todo List
- [ ] Create `period-selector.tsx` (controlled)
- [ ] `nextPeriodLabel` helper
- [ ] Stepper disable logic (oldest/newest)
- [ ] Select with "· current" label
- [ ] "+ New half-year" gating (latest only + zero-objective tooltip)
- [ ] Confirm dialog via app-dialog
- [ ] `startNewPeriod` mutator in objectives data
- [ ] Typecheck

## Success Criteria
- Steppers disable at oldest/newest bounds.
- "+ New half-year" only on latest period; disabled with tooltip when user has zero current-period objectives.
- Confirm dialog copy matches spec; confirming prepends next period and makes it current.
- Mounted twice with independent state (verified in phases 03 & 06).

## Risk Assessment
- **Med / Med:** shared PERIODS mutation from one mount unexpectedly affecting the other's rendered options. Mitigation: options come from shared source (intended), but each mount's `value` is independent; test both mounts after "New half-year".
- **Low / Med:** wrong next-label math across year boundary. Mitigation: unit-test `nextPeriodLabel` for 1st/2nd and year rollover.
- **Low:** "New half-year" enabled when it shouldn't be. Mitigation: gate on `value===current===periods[0]` AND count>0.

## Security Considerations
None — presentational + in-memory mutation.

## Next Steps
Unblocks the period-selector mounts in phases 03 and 06 (and read-only past-period gating used by 03/06).
