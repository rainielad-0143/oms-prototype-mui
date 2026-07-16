# Parity Audit — Analytics / AI Assistant / Reports

Prototype source: `prototype/Team_Titan_prototype/admin-oms/` @ `ba5e8f5` (latest).
App: Next.js + MUI. Scope = behavior/structure parity + AGENTS.md flags. No files edited.

---

## 1. Analytics

- [DONE] KPI-focused refactor / dept analytics removed — leader view has team table, distribution, top/low, attention; NO department breakdown (matches commit 8d940d7). `leader-analytics.tsx:41-161`.
- [DONE] KPI section (definition · measurement · threshold), scope-filtered, `kpiStat` threshold logic (≥100 Exceeded / ≥80 On Track / <80 At Risk). `kpi-section.tsx:24-111` == prototype `kpiCard`/`kpiSection` (views-analytics.js:45-71).
- [DONE] Employee: 4 stat tiles (Overall 88 / Active / Avg / Peer 4.4 hardcoded per proto), KPI(employee), Performance Trend sparkline, Status Mix, Objective Progress rows. `employee-analytics.tsx:37-72` == proto `employeeAnalytics` (76-103).
- [DONE] Leader stat tiles, Status Mix, Team Performance table, Performance Distribution donut, Top Performers, Low Performance Alerts, Needing Attention (incl. "No one needs attention 🎉" empty state). `leader-analytics.tsx:57-160`.
- [MISSING] Leader **Evaluation Progress** card — proto renders "X of Y objectives manager-evaluated" + active-member count + progress bar (views-analytics.js:126-129,153-157). No equivalent in `leader-analytics.tsx` (goes Status Mix → Team Performance directly). Needs: card computing `evaluated/periodObjs` + `activeHead` + `evalPct` progress bar.
- [PARTIAL] Charts not ApexCharts — Sparkline is raw `<svg>` (`sparkline.tsx:38`), Donut/InsightBar/BarChart are CSS/Box (`donut.tsx`, `insight-bar.tsx`, `bar-chart.tsx`); no `apexcharts` dep in package.json. Faithful to prototype (which is also custom SVG/CSS) but violates AGENTS.md "Use ApexCharts for all chart visualizations." Flag only.
- [DONE] Band colors mapped to theme tokens, not hardcoded. `band-colors.ts`.

## 2. AI Assistant

- [DONE] Greeting copy says "OMS" (not "OBS"), both roles. `ai-chat.tsx:23-26` == proto (views-ai.js:16-18).
- [DONE] Role scoping — employee self-only vs leader team: reportList, suggestions, cannedanswers, fallback all switch on role. `ai-assistant.tsx:26`, `ai-chat.tsx:35-38`; data in `lib/data/ai.ts` (employeeReports/employeeChat* present, matches mock-data.js).
- [DONE] On-demand chat: ~350ms fake delay, autoscroll, suggestion tags, keyword matching. `ai-chat.tsx:59-68,54-57`.
- [DONE] "Scoped to your own data" hint for employees. `ai-assistant.tsx:28,108`.
- [DONE] AI Performance Summary + AI Objective Progress (estimate % + reasons check-list) + AI Report Generation buttons. `ai-assistant.tsx:39-103`.
- [DONE] Report modal: Close + Export PDF only, shows AI.summary + mocked disclaimer. `report-dialog.tsx` == proto [data-report] modal (views-ai.js:138-148).
- [MISSING/DIVERGENT] **On-demand "AI Insights" generation** — the prototype's headline refactor (views-ai.js:5-7,44-53,79-88). Proto has an *AI Insights* card with a `Generate AI Insights` / `↻ Regenerate` button + `insightsShown` state + empty-state prompt ("Click Generate… AI gathers facts only — it does not write feedback"), and on generate shows two-column **Data-flagged observations** / **Supporting data** with disclaimer "AI gathers objective data and observations only — it does not write or suggest feedback." The app has NONE of this: instead it renders a **static, always-visible** card titled "✦ AI Suggested Feedback" (leader) / "Your Strengths & Focus Areas" (employee) with Strengths/Improvement columns (`ai-assistant.tsx:27,70-93`). App reflects the pre-refactor version. Needs: replace static feedback card with on-demand insights card (generate button + state + empty state + data-only framing + disclaimer).
- [DIVERGENT] Leader card title "✦ AI Suggested Feedback" directly contradicts prototype's stated principle that the assistant "never authors or suggests feedback" (views-ai.js:5-6). Rename/reframe to data-only insights.

## 3. Reports

- [DONE] Leader-only guard — AppShell redirects non-leader off `/reports`→`/objectives` and holds render until role hydration. `app-shell.tsx:52-57,66-68`. Matches latest proto app.js gating `["reports","feedback","admin"]` (app.js:287-294).
- [DONE] Nav: Reports is `leaderOnly` and ordered AFTER Feedback with `dividerBefore` on the leader group; sidebar filters leaderOnly. `nav-config.ts:31-33`, `sidebar.tsx:33`. Matches proto nav order (index.html:45-52).
- [DONE] Report catalog content parity (leader 4 reports / employee 3), descriptions verbatim. `lib/data/reports.ts` == proto REPORT_SETS (views-reports.js:7-19).
- [DONE] Report card: Generate draft + PDF/Excel/CSV export buttons. `report-card.tsx` == proto `reportCard`.
- [DONE] Draft dialog: Close + Export PDF(primary)/Excel/CSV, shows AI.summary, mocked disclaimer; export fires toast. `report-draft-dialog.tsx`, `reports/page.tsx:28-30,53`. Matches proto `openReportDraft`+`reportsToast`.
- [DONE] Scope text ("team & personal" / "your own"), PERIOD, page-level "simulated" disclaimer. `reports/page.tsx:26,35-43`.
- [PARTIAL] Stale intent: `reports/page.tsx:18-19` doc comment says "Available to every role (not leader-gated)" — contradicts the actual AppShell guard AND latest prototype (which IS leader-gated). Also `REPORT_SETS.employee` is now dead code (employees can never reach the page). Cosmetic; update comment / consider dropping employee branch.

---

## TOP GAPS (most important first)

1. **[HIGH] AI: on-demand "Generate AI Insights" missing / static feedback card is stale-divergent.** App still shows an always-visible "AI Suggested Feedback"/"Strengths & Focus Areas" card; prototype replaced this with an on-demand, data-only *AI Insights* card (generate button + insightsShown state + empty state + "Data-flagged observations"/"Supporting data" + "does not write or suggest feedback" disclaimer). `ai-assistant.tsx:27,70-93` vs views-ai.js:44-88.
2. **[HIGH] AI: "AI Suggested Feedback" title violates the data-only principle.** Prototype: assistant never authors/suggests feedback. Reframe to insights/observations. `ai-assistant.tsx:27`.
3. **[MED] Analytics: leader "Evaluation Progress" card missing.** Manager-evaluated X/Y + active members + progress bar absent. views-analytics.js:153-157 → `leader-analytics.tsx`.
4. **[LOW] AGENTS.md: charts are custom SVG/CSS, not ApexCharts** (sparkline/donut/insight-bar/bar-chart). Faithful to prototype but off-spec; no `apexcharts` dep.
5. **[LOW] Reports: stale "not leader-gated" doc comment + dead `REPORT_SETS.employee`.** Guard actually exists; comment misleads. `reports/page.tsx:18-19`, `reports.ts`.

## Unresolved questions

- Is the ApexCharts mandate meant to override prototype visual fidelity here, or is matching the prototype's lightweight custom charts acceptable? (Affects gap #4 severity.)
- Should the employee AI still surface any strengths/improvement content at all, or is it fully replaced by the on-demand data-only insights card? (Prototype folds strengths/improvements into the *insights* body only after Generate.)
- `lowPerformers(71)` vs prototype `score < 72` — assumed equivalent (≤71); confirm selector semantics if exact threshold matters.
