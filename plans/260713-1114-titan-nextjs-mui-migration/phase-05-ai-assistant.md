# Phase 05 — AI Assistant view (`/ai`)

**Owner:** Nico · **Priority:** P2 · **Status:** pending · **Depends on:** 01, 02

## Goal
Port `views-ai.js`. Role-aware: employee = self-scoped; leader = full cross-team toolkit.
Left column = AI cards; right column = mock chat.

## Files to create
- `app/(dashboard)/ai/page.tsx` — `"use client"`; reads `useRole()`.
- `app/components/ai/ai-assistant.tsx` — 2-col layout:
  - Left stack: `SectionCard` AI Performance Summary (`ai-narrative` gradient style); AI Objective Progress (estimate % + reasons `CheckList`); AI Suggested Feedback / Strengths & Focus (2-col strengths/improvements); AI Report Generation (report `Button`s → open report dialog).
  - Right: `<AiChat/>`.
- `app/components/ai/ai-chat.tsx` — `"use client"` chat state: log (bot greeting), suggestion `Tag`s, input + Send. Answer matching ports `answer()` (canned `.match` includes logic) + fake 350ms delay. Role-scoped canned/fallback sets.
- `app/components/ai/report-dialog.tsx` — `AppDialog` showing generated-draft narrative + "report generation is mocked" note + Close/Export PDF.

## Data
`AI` object (summary, progress, feedback, reports, chat sets) — role selects employee vs leader variants.
Move `answer()` matching into a small pure helper (`lib/data/ai-chat.ts` or inside `ai-chat.tsx`).

## Behavior contract
- Suggestion tag click → sends that question.
- Send / Enter → push user msg, then bot reply after delay; autoscroll log.
- Report button → dialog with mocked draft.
- Employee scope hint shown; employee never sees cross-person canned answers.

## Todo
- [ ] `report-dialog.tsx`
- [ ] `ai-chat.tsx` (state + matching + delay + autoscroll)
- [ ] `ai-assistant.tsx` cards
- [ ] `ai/page.tsx` role switch
- [ ] build + tsc; verify chat, suggestions, reports, role scoping

## Success criteria
- Chat matches canned answers per role; fallback works; delay + autoscroll present.
- AI narrative gradient card matches prototype.
- Report dialog matches.

## Deviations / assumptions
- Chat is fully mocked (no LLM); matching logic ported verbatim.
