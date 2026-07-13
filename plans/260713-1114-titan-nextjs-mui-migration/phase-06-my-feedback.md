# Phase 06 — My Feedback view (`/my-feedback`)

**Owner:** Nico · **Priority:** P2 · **Status:** pending · **Depends on:** 01, 02

## Goal
Port the "received" half of `views-reviews.js`. Both roles: shows the feedback the signed-in
user has received (read-only) + history. Empty state when none.

## Files to create
- `app/(dashboard)/my-feedback/page.tsx` — `"use client"`; `getReceivedEvaluation(currentUser.name)`.
- `app/components/feedback/received-eval-card.tsx` — read-only eval card: evaluator + role, period + finalized date, "Finalized" chip, final score + summary, Strengths/Improvements (`CheckList` 2-col), Leader Comments, optional Acknowledge action. Reused in the history modal (Phase = here) via `inModal` prop. **Shared with Phase 07 not required, but keep standalone.**
- `app/components/feedback/feedback-history.tsx` — history list rows (period · score · evaluator + "View" → dialog rendering `received-eval-card` in modal mode).

## Data
`RECEIVED_EVALUATIONS[name]` with `history[]`. Empty → friendly empty card.

## Behavior contract
- Acknowledge → toast (AppDialog confirm).
- History "View" → dialog with that period's full eval card.

## Todo
- [ ] `received-eval-card.tsx` (+ `inModal` variant)
- [ ] `feedback-history.tsx`
- [ ] `my-feedback/page.tsx` (received + history + empty state)
- [ ] build + tsc; verify both roles (Abdul employee, Andre leader) + empty case

## Success criteria
- Received card + history match prototype for both seeded users.
- Empty state shows when no evaluation exists.

## Deviations / assumptions
- Acknowledge is a toast only (prototype parity).
