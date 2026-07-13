# Phase 07 — Feedback (give) view (`/feedback`) — Leader only

**Owner:** Nico · **Priority:** P2 · **Status:** pending · **Depends on:** 01, 02, 04

## Goal
Port the "giving feedback" half of `views-reviews.js`. Leader-only (nav-gated + route guard).
Team list → select member → their objectives (context) + AI-insights + score/feedback editor,
plus a scheduling card with Google Calendar links.

## Files to create
- `app/(dashboard)/feedback/page.tsx` — `"use client"`; guard: if `role !== "leader"` → `router.replace("/my-feedback")`. Owns `ReviewState` (subjectIdx, override, insightsShown, feedbackText) via `useState`/reducer.
- `app/components/feedback/team-list.tsx` — `SectionCard "Your Team"`: rows (PersonCell + role + optional "Leader" tag + status badge + "Give Feedback" button). Selected row highlighted.
- `app/components/feedback/member-objectives.tsx` — selected member's objectives (reuses `objective-progress-rows`); clicking a row opens `objective-detail-dialog` (from Phase 04).
- `app/components/feedback/feedback-editor.tsx` — `SectionCard "Give Feedback: {name}"`: AI Insights header + Generate/Regenerate button; insights body (facts derived from member objectives + evidence, on demand); Final score `TextField`(number); Your Feedback `TextField`(multiline); Finalize button (validates score 0–100 + non-empty feedback → toast + mark finalized).
- `app/components/feedback/schedule-card.tsx` — `SectionCard "Scheduled Feedback"`: Google connect toggle chip; add-row form (member `Select`, date, time, notes, Schedule); list of scheduled sessions each with real "Add to Google Calendar" link (`googleCalUrl`) + Remove. In-session mutable list.

## Data / logic
- `TEAM_EVALUATIONS` (mutable session state → lift into page state), `getObjectivesByOwner(subject.name)`, `SCHEDULED_EVALUATIONS` (session state), `GOOGLE_CAL`.
- `renderInsights` → a pure function building fact bullets from objectives (avg progress, on-track/at-risk, per-objective, evidence). Put in `lib/data/feedback-insights.ts`.

## Behavior contract
- Select member → resets insightsShown + feedbackText, loads existing score into override.
- Generate AI Insights → shows fact bullets (AI gathers facts only; leader writes feedback).
- Finalize → validation toasts; on success sets member status=finalized + score, toast.
- Schedule → validates, appends session, toast; Remove deletes; Google toggle flips connected chip.

## Todo
- [ ] `lib/data/feedback-insights.ts`
- [ ] `team-list.tsx`, `member-objectives.tsx`, `feedback-editor.tsx`, `schedule-card.tsx`
- [ ] `feedback/page.tsx` state + leader guard + objective-detail dialog wiring
- [ ] build + tsc; verify select/insights/finalize/schedule flows as leader; employee redirect

## Success criteria
- Full leader workflow works: pick member → insights → score+feedback → finalize.
- Scheduling add/remove + Google Calendar link + connect toggle work.
- Employee hitting `/feedback` is redirected; nav item hidden for employees.

## Deviations / assumptions
- Mutations are in-memory session state (reset on reload) — prototype parity.
- Google Calendar link is a real template URL; "connect" is mocked.
