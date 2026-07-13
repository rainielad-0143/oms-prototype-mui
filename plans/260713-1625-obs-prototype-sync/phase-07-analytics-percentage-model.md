# Phase 07 — Analytics Percentage-Model Adaptation

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md) (assumption A2)
- Prototype commit `ff9a9e1`
- Depends on: phase 03 (`objAchieved`/`pctStatus`, period filtering). **Lands within the phase-03 green-build boundary** — removing old fields breaks Analytics reads immediately.

## Overview
- **Priority:** High.
- **Status:** pending
- **Description:** Swap stored `progress`/`status`/`score`/`finalScore`/`aiScore` reads for derived `objAchieved()`/`pctStatus()` everywhere objectives are read (status-mix chart, objective progress rows, employee/leader stat tiles). Filter objective sets to `period === PERIOD` (current) instead of mixing history. Rename "Avg Progress" → "Avg Achievement"; delta copy "vs last Q" → "vs last H".

## Key Insights
- All objective-derived analytics must use the shared helpers (DRY) — no local re-implementation of status thresholds.
- Historical-period mixing was implicit before; now explicitly filter to current period for objective-based views.
- **Assumption A2:** Performance-Distribution donut + `band-colors.ts` unchanged (no diff evidence). Only touch if the field removal breaks its compilation; if so, adapt its input to `objAchieved()` and FLAG to user.

## Requirements
- Functional:
  - Status-mix chart: derive each objective's status via `pctStatus(objAchieved(o))`, over current-period objectives only.
  - Objective progress rows: show `objAchieved(o)` as the percentage; derived status chip.
  - Employee stat tiles + Leader stat tiles: compute averages/counts from `objAchieved` over current-period objectives.
  - Rename tile label "Avg Progress" → "Avg Achievement".
  - Delta copy "vs last Q" → "vs last H" wherever it appears in analytics tiles.
  - Leader status-mix filtered to current period.
- Non-functional: reuse `objAchieved`/`pctStatus` (phase 03); reuse `stat-tile.tsx`, chart primitives; no new deps.

## Architecture
Data flow:
- Input: objectives (phase-03 selectors), filtered `period === PERIOD`.
- Transform: per objective `achieved = objAchieved(o)`, `status = pctStatus(achieved)`; aggregate for tiles (avg achievement), status-mix segments (counts by derived status).
- Exit: charts + tiles rendered from derived values; no stored `progress/status/score/finalScore/aiScore` reads remain.

## Related Code Files
**Modify:**
- `app/components/analytics/employee-analytics.tsx` — tiles + rows use `objAchieved`/`pctStatus`; current-period filter; "Avg Achievement"; "vs last H".
- `app/components/analytics/leader-analytics.tsx` — status-mix + tiles from derived helpers; current-period filter; label/copy updates.
- `app/components/analytics/objective-progress-rows.tsx` — percentage = `objAchieved`; derived status chip. (Note: this row shell is also reused as base by phase 05.)
- `app/components/analytics/status-mix-segments.ts` — compute segments from `pctStatus(objAchieved(o))` over current-period objectives.
- `lib/data/analytics.ts` — if it precomputes any objective progress/status aggregates, re-derive from helpers/current period.

**Conditionally touch (A2 — only if compile breaks):**
- `app/components/ui/charts/donut.tsx` + any `band-colors.ts` — adapt input to `objAchieved`; FLAG change to user.

## Implementation Steps
1. From phase-03 grep list, locate every analytics read of `progress/status/score/finalScore/aiScore`.
2. Replace with `objAchieved(o)` / `pctStatus(...)`; import from `lib/data/objective-status.ts`.
3. Add current-period filter (`period === PERIOD`) to objective sets feeding status-mix, rows, tiles.
4. Rename "Avg Progress" → "Avg Achievement"; "vs last Q" → "vs last H".
5. Update `status-mix-segments.ts` to derive from helpers.
6. Rebuild; if donut/band-colors breaks, adapt input to `objAchieved` and note assumption override.
7. Coordinated typecheck/build (phase-03 boundary).

## Todo List
- [ ] Replace stored-field reads with objAchieved/pctStatus (employee + leader analytics)
- [ ] Current-period filter on objective sets
- [ ] status-mix-segments derives from helpers
- [ ] Rename "Avg Progress" → "Avg Achievement"
- [ ] Copy "vs last Q" → "vs last H"
- [ ] Verify donut/band-colors still compile (A2)
- [ ] Build green

## Success Criteria
- No analytics component reads stored `progress/status/score/finalScore/aiScore` on objectives.
- Status-mix, progress rows, and tiles reflect derived achievement/status over current-period objectives.
- Tile reads "Avg Achievement"; delta reads "vs last H".
- Donut/band-colors either untouched (A2 holds) or adapted + flagged.

## Risk Assessment
- **High / High (timing):** if phase 07 lags phase 03, the build is red (Analytics reads deleted fields). Mitigation: land inside the phase-03 coordinated pass (decision 3).
- **Med / Med:** double status logic drift if someone re-implements thresholds locally. Mitigation: only `pctStatus` — grep to confirm no inline `>=70`/`>=100` remain in analytics.
- **Med / Low:** current-period filter over-narrows a view that should show trends across periods (e.g. sparkline history). Mitigation: filter only OBJECTIVE-status views; leave historical trend series (KpiTrend/TrendPoint) as-is unless field-dependent.
- **Low:** A2 wrong — donut did change. Mitigation: flagged assumption; user can request a follow-up.

## Security Considerations
None new. Mock aggregates only.

## Next Steps
Land with phase 03. Feeds phase 08 verification.
