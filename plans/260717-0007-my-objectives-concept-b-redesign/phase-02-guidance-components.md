# Phase 02 — Guidance reusable components

## A. `app/components/ui/period-stepper.tsx` (new)
MUI `Stepper` (non-linear, `alternativeLabel`, responsive: horizontal on `sm+`, vertical on `xs`)
showing the half-year lifecycle. Presentation only — receives derived booleans, no logic.

**Props:** `steps: { label: string; done: boolean; hint?: string }[]`, `activeStep: number`.
Render each as `Step completed={done}` + `StepLabel`(+ optional caption). `activeStep` = first
not-done index. Server-safe (no hooks). Theme tokens only.

## B. `app/components/objectives/objectives-attention-panel.tsx` (new)
"Needs your attention" callout. Presentation only.

**Props:** `items: { id: number; title: string; reason: string }[]`, `onJump: (id: number) => void`.
- Render nothing when `items` empty.
- `DashboardCard` (or amber-toned surface via `theme.palette.status.amber`) titled
  "Needs your attention (n)"; each item a `Button`/`ListItemButton` → `onJump(id)` with reason text
  (e.g. "Self-assessment not started", "Proof of output required").

## Out of scope
- No data fetching; page computes `steps`/`items`/`activeStep` and passes them in.

## Done when
- Both components compile, are exported, use only theme tokens + MUI, and render from props.
