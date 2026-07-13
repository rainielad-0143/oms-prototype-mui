# Phase 04 — Objectives view (`/objectives`)

**Owner:** Nico · **Priority:** P1 · **Status:** pending · **Depends on:** 01, 02

## Goal
Port `views-objectives.js`. Personal for both roles: each user sees only their own objectives.
Table + create dialog + detail dialog (criteria + evidence).

## Files to create
- `app/(dashboard)/objectives/page.tsx` — `"use client"`; owns dialog open state (selected objective id, create-open).
- `app/components/objectives/objectives-table.tsx` — section head (title + count + "Create Objective" `Button`), `Table` of objectives (title/period, weight, target, `ProgressBar`+%, `StatusChip`); rows clickable → open detail.
- `app/components/objectives/objective-detail-dialog.tsx` — `AppDialog`: header (title, `StatusChip`, weight, due), description, progress, Success Criteria (`CheckList`), Evidence (`CheckList` + source `Tag`, "Auto-collected from GitHub · Backlog · Slack"), footer Close / Edit.
- `app/components/objectives/create-objective-dialog.tsx` — `AppDialog` form: Title `TextField`; 3-col Weight(number)/Target(date)/Period(`Select`); Assign To `Select` (employees); Success Criteria `TextField` multiline; footer Cancel / Create. Non-persisting (prototype behavior) — closes on submit.

## Data
`getObjectivesByOwner(currentUser.name)`; `EMPLOYEES` for assignee select. Objective detail from id lookup.

## Behavior contract
- Click row → detail dialog for that objective id.
- "Create Objective" → create dialog; Cancel/Create both close (no persistence — matches prototype).
- Detail "Edit" closes (stub, matches prototype).

## Reuse
`objective-detail-dialog` is reused by Phase 07 (leader clicks a member's objective). Keep it standalone + id-driven.

## Todo
- [ ] `objectives-table.tsx`
- [ ] `objective-detail-dialog.tsx`
- [ ] `create-objective-dialog.tsx`
- [ ] `objectives/page.tsx` wiring dialog state
- [ ] build + tsc; verify table, both dialogs, criteria/evidence rendering

## Success criteria
- Table matches prototype columns and clickable-row behavior.
- Detail dialog shows criteria (done/undone icons) + evidence with source tags.
- Create dialog form fields + selects match; opens/closes cleanly.
- Responsive: table scrolls / stacks gracefully on mobile.

## Deviations / assumptions
- Create/Edit are non-persisting mocks (prototype parity).
