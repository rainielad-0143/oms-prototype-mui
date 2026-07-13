# Clarifications — OBS Prototype Sync

Authoritative record of decisions. Do NOT re-ask resolved items.

## Session 2026-07-13

- Q: Should Google SSO be mocked (matching prototype's simulated sign-in) or real OAuth? → A: Keep mocked — single centered button, fake sign-in via localStorage flag, no new auth deps/secrets.
- Q: What happens to the login-page Employee/Leader role ToggleButtonGroup? → A: Remove it from login entirely; rely on the existing topbar role-toggle.tsx (already in app shell), matching the prototype which dropped role selection from login.
- Q: How should the breaking Objective type change roll out? → A: Single coordinated change — update the type and all consumers (Objectives, Feedback, My Feedback, Analytics) together in one pass so the build stays green throughout, matching how the prototype itself did it in one commit.
- Q: What happens to the legacy overall-score review model (RECEIVED_EVALUATIONS, finalScore, strengths/improvements, Finalize-Feedback flow)? → A: Remove fully — delete the finalScore-based flow and dead mock data, matching the prototype's own cleanup note.

## Assumptions (flagged — user may override)

- A1: Evidence feature (`evidence: {src,text}[]`) kept as-is. Prototype treats it as an optional differentiator; no diff evidence it was removed. Keep the type field and detail-dialog display.
- A2: Performance-Distribution donut + `band-colors.ts` chart left untouched. No diff evidence the chart itself changed in 389530f→ff9a9e1. Only touch if it fails to compile after the data-model change.
