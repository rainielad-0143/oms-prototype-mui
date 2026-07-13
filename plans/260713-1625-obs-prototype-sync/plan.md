---
title: "OBS Prototype Sync — Port prototype updates into Next.js+MUI"
description: "Sync the MUI implementation to the updated static prototype (389530f→ff9a9e1) without rewriting the project."
status: pending
priority: P1
effort: ~18h
branch: main
tags: [migration, sync, mui, objectives, refactor]
created: 2026-07-13
---

# OBS Prototype Sync

Port prototype changes (submodule `prototype/Team_Titan_prototype`, commit `389530f`→`ff9a9e1`) into the existing Next.js 16 + MUI 9 app. Preserve architecture and reusable primitives; touch only affected files. Prototype is the UI/UX source of truth.

## Core breaking change

The `Objective` type is reshaped (drops `weight/progress/status/target/criteria`, adds `category/selfPercent/selfReport/managerPercent/managerComment`). Per **decision 3**, the type + all consumers change together in ONE coordinated pass so the build never breaks. Legacy overall-score review model (`finalScore`, `RECEIVED_EVALUATIONS`, Finalize flow) is removed fully (**decision 4**).

## Phases

| # | Phase | Priority | Depends on | Status |
|---|-------|----------|-----------|--------|
| 01 | [Product rename → OBS](phase-01-product-rename.md) | High | — | pending |
| 02 | [Login redesign (mocked Google SSO)](phase-02-login-redesign.md) | High | — | pending |
| 03 | [Data model + Objectives page rework](phase-03-data-model-objectives.md) | High | — (foundational) | pending |
| 04 | [Shared period-selector component](phase-04-period-selector-component.md) | High | 03 | pending |
| 05 | [Feedback (giving) rework](phase-05-feedback-giving-rework.md) | High | 03, 04 | pending |
| 06 | [My Feedback (received) rework](phase-06-my-feedback-received-rework.md) | High | 03, 04 | pending |
| 07 | [Analytics percentage-model adaptation](phase-07-analytics-percentage-model.md) | High | 03 | pending |
| 08 | [Legacy cleanup verification pass](phase-08-legacy-cleanup-verification.md) | Medium | 03,05,06,07 | pending |

## Dependency / sequencing notes

- **01 and 02 are independent quick wins** — can run first or in parallel, no data-model coupling.
- **03 is foundational and blocks 04–07.** Because removing old `Objective` fields breaks Analytics/Feedback reads at compile time, phase 03 must land **together with (or immediately followed by) 07** and the shared helpers must exist before consumers compile. Recommended: implement 03's type + helpers + data reseed, then in the same coordinated pass fix every consumer (04–07) before running the build. Treat 03→07 as one green-build boundary.
- **04 (period-selector)** is a new shared primitive needed by 03 (Objectives), 05, 06.
- **08** is a verification/cleanup sweep: confirm no dangling references to removed types/fields/components.

## Shared new helpers (defined in phase 03, used everywhere)

- `objAchieved(o) = o.managerPercent ?? o.selfPercent ?? 0`
- `pctStatus(pct) = pct>=100?"completed":pct>=70?"on-track":pct>0?"at-risk":"draft"`
- Constants: `PERIOD`, `PERIODS`, `LIMITS = {organization:3, personal:5}`, `MISSION_STATEMENTS`

## Assumptions (see clarifications.md A1/A2)

- Evidence feature kept as-is.
- Performance-Distribution donut / `band-colors.ts` untouched unless it breaks compilation.

## Out of scope

- Internal codenames (`titan-authed`/`titan-role` localStorage keys, comments) stay unchanged — cosmetic copy change only.
- Real OAuth, new auth deps/secrets.
- Schedule / Google Calendar mock data (`SCHEDULED_EVALUATIONS`, `GOOGLE_CAL`) — unrelated.
