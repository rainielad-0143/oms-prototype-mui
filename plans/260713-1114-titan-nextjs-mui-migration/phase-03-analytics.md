# Phase 03 — Analytics view (`/analytics`)

**Owner:** Nico · **Priority:** P1 · **Status:** pending · **Depends on:** 01, 02

## Goal
Port `views-analytics.js`. Role-aware: employee = personal analytics; leader = team + org analytics.
Default landing page after login.

## Files to create
- `app/(dashboard)/analytics/page.tsx` — reads `useRole()`, renders `<EmployeeAnalytics>` or `<LeaderAnalytics>`.
- `app/components/analytics/employee-analytics.tsx`
- `app/components/analytics/leader-analytics.tsx`
- `app/components/analytics/objective-progress-rows.tsx` — shared compact rows (title + weight/due + `ProgressBar` + `StatusChip`). Reused by leader/feedback too.

## Employee analytics (composition)
- 4 `StatTile` grid: Overall Score 88 (+4), Active Objectives (count), Avg Progress %, Peer Rating 4.4 (+0.3).
- 2-col: `SectionCard "Performance Trend"` → `<Sparkline data={TREND_6M} labels={TREND_LABELS}/>`; `SectionCard "Objective Status Mix"` → `<InsightBar segments={statusMix(mine)}/>`.
- `SectionCard "Objective Progress"` → `objective-progress-rows` for `getObjectivesByOwner(currentUser.name)`.

## Leader analytics (composition)
- 4 `StatTile`: Team Avg 80 (+2), Objective Completion 78% (+6%), Pending Feedback (count), Need Attention (count, -1).
- `SectionCard "Objective Status Mix (All)"` → `InsightBar(statusMix(all))`.
- 2-col: Team Performance `Table` (PersonCell, score, ProgressBar, StatusChip) | Performance Distribution `<Donut segments={distribution}/>`.
- 2-col: Department Performance `Table` | Department Score Comparison `<BarChart/>`.
- 2-col: Top Performers list | Low Performance Alerts list.
- `SectionCard "Employees Needing Attention"` list.

## Data
`statusMix`, `topPerformers`, `lowPerformers`, `getTeam("Engineering")` from `lib/data/selectors`.
Band colors → theme tokens (green-deep/lime/amber/red). Move `BAND_COLORS` to a const map.

## Todo
- [ ] `objective-progress-rows.tsx`
- [ ] `employee-analytics.tsx`
- [ ] `leader-analytics.tsx`
- [ ] `analytics/page.tsx` role switch
- [ ] build + tsc; visually diff vs prototype (both roles)

## Success criteria
- Employee vs leader render matches prototype content and layout.
- Charts (sparkline, donut, bars, insight bar) visually match.
- Responsive: grids collapse to single column < 900px.

## Deviations / assumptions
- Hardcoded headline stats (88, 80, etc.) kept verbatim from prototype (mock).
