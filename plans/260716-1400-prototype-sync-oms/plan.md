# Prototype Sync — OMS (admin-oms) → Next.js + MUI

**Owner:** Carlo (plan) → Nico (build) · **Base:** clean commit `341a1ad` · **Branch:** feat/oms-v3
**Source of truth:** `prototype/Team_Titan_prototype/admin-oms/` · **Prototype target:** `82c761f` (was `1eaa8c4`)
**Delta v1 (`53032c0..1eaa8c4`):** +1,149 / −496, 18 files — original scope of P01–P06.
**Delta v2 (`1eaa8c4..82c761f`, feat `bb1ce6d`):** +638 / −273, 14 files — re-baselined 260716; folded into P02–P05 (see "Delta v2 fold-in" below).

## Goal
Faithfully sync the MUI app to the latest `admin-oms` prototype: new data model (OKR key results, per-objective evidence, cycle/project-driven peer review, MCP connectors), IA changes (remove My Feedback + Evidence pages), and OMS branding. Preserve architecture; reuse `lib/theme` + `lib/theme/components`; no rewrites.

## Scope confirmed with user
Full functional sync · destructive IA (delete `my-feedback/` + `evidence-review/`) · clean isolated base.
Out of scope: analytics & reports views (unchanged since last sync); AI (trivial +4, folded into P6).

## Phases
| # | Phase | Owner | Gates | Status |
|---|-------|-------|-------|--------|
| 01 | [Types & data model](phase-01-types-and-data-model.md) | Carlo/Nico | blocks 02–05 | ✅ done (tsc+build clean) |
| 02 | [Navigation, IA & branding](phase-02-nav-ia-branding.md) | Nico | after 01 | ✅ done (v1 + v2 branding/nav patch) |
| 03 | [Objectives: OKR + Evidence + My-Feedback fold-in](phase-03-objectives-okr-evidence.md) | Nico | after 01 | ✅ done (3a/3b/3c; Final Score now computed from objAchieved avg) |
| 04 | [Peer Review rework (assignment-driven)](phase-04-peer-review-assignments.md) | Nico | after 01 | ✅ done (assignment model, cycle selector, withheld results, filters popover) |
| 05 | [Admin Connectors](phase-05-admin-connectors.md) | Nico | after 01 | ✅ done (connectors + evaluator assign + org-only templates) |
| 06 | [Styles polish + verification + gitlink bump](phase-06-polish-verify.md) | Nico/Carlo | after 02–05 | ◐ AI copy ✅ · styles/theme ✅ · tsc+build ✅ · gitlink bump ☐ (needs commit) |

> **Status reconciled 260716-2153** (parity audit `plans/reports/agent-260716-2111-oms-parity-audit.md`): working tree was far ahead of this table. Closed the 2 remaining code gaps (AI "OBS"→"OMS" copy; Final Overall Score computed instead of hardcoded 71). tsc + `next build` clean.

> **New prototype update 260716-2223** — prototype remote advanced `82c761f → ba5e8f5` ("rework Leader Feedback around assigned employees + Slack-style picker"). Incorporated: `/feedback` reworked to assigned-employee model (`employeesAssignedTo` selector), single-column layout, `MemberPickerDialog` (Slack-style search) + `EvalStartCard` (start-evaluation gating); `team-list.tsx` removed. tsc + `next build` clean. **New gitlink bump target: `53032c0 → ba5e8f5`.** Remaining item: commit.

> **Admin tab-set correction 260716-2245** — app had legacy `Departments`+`Teams` tabs (dropped by OMS prototype) and was missing the `Peer Review` tab. Removed dept/teams tabs + components (`departments-tab`/`teams-tab`/`department-dialog`/`team-dialog` deleted; `lib/data/org.ts` now dead data, left in place); added `peer-review-tab.tsx` + `criterion-dialog.tsx` (manage `PEER_REVIEW_TEMPLATE.criteria`). Final tab order = prototype `OMS_TABS`: Users · Templates · Peer Review · Connectors. tsc + build clean.

> **Full parity sweep 260716-2332** (reports `plans/reports/agent-260716-2257-parity-{objectives,peer-review,analytics-ai-reports}.md`) — swept Objectives / Peer Review / Analytics / AI / Reports vs `ba5e8f5`; core ports confirmed faithful. Closed gaps (3 parallel implementers): **Objectives** — archived objectives (archive/restore/section, excluded from active lists + Final Score + caps), targetDate, "Not evaluated yet" label, create count hint. **Peer Review** — write-review anonymity header + progress UX + rating descriptors, leader ⋯ row-actions (mock) + per-reviewer delete, 5 summary tiles restored, anon tags, generate toast counts. **AI** — static suggested-feedback card → on-demand data-only `AiInsightsCard`. **Analytics** — leader Evaluation-Progress card. **Reports** — dead employee branch + stale comment removed. Decisions: charts kept custom-SVG (no ApexCharts dep). tsc + `next build` clean (all 9 routes). Legacy `PEER_REVIEWS` retained (still read by analytics). Remaining: commit + gitlink bump `53032c0 → ba5e8f5`.

Phases 02–05 are independent once 01 lands (parallelizable). Each phase ends with `npx tsc --noEmit` + targeted `npx next build`.

## Key data-model additions (P1)
- `Objective`: `+ keyResults[]`, `+ measurement`, `+ evidenceExpected`, `+ evidenceSources[]`, `+ evidenceNotes`
- New: `KeyResult`, `EvalCycle`, `Project`, `ProjectMembership`, `PeerReviewCriterion`, `PeerReviewTemplate`, `PeerReviewScore`, `Connector`
- `PeerReview`: reworked request-based → assignment-based (`cycleId`, `projectId`, `scores[]`)

## Delta v2 fold-in (`1eaa8c4..82c761f`) — data-model addendum to P01
- `Employee`: `+ evaluators: string[]` (OMS-assigned evaluators; replaces the read-only `manager` display in Admin)
- `Objective`: `+ requiresProof: boolean`, `+ proofs: {kind:"link"|"image", value, name}[]`, `+ weight: string`, `+ focusAreas: string[]`
- `ObjectiveTemplate`: **remove** `cadence`; template `items[]` **remove** `category` (templates are Organization-only now)
- New shared UI concepts (no new persistent types): **ObjForm** (shared create-objective field set), **Proof of Output** panel

## Delta v2 fold-in — where each change lands
| Prototype change | Phase | Note |
|---|---|---|
| PNG logo + "SUN* OMS" wordmark/subtitle, PNG favicon; Reports → leader-only, moved below Feedback | **02** | P02 done → re-open for branding/nav-order patch |
| Proof of Output (submit link/image, gates self-score=100%); self-eval → modal; collapsible self/mgr panels; mission edit-behind-button; ObjForm (weight+focusAreas+requiresProof) | **03** | folds into 3b/3c (not yet built) |
| Peer results **withheld** (remove About Me tab; hide scores on completed); Assignments grid gains **Result** column + Filters **popover** (deferred-apply) + active-filter chips | **04** | supersedes original About-Me design |
| Admin **Assign Evaluator** (multi) replaces Manage User (role/dept/status); templates org-only (drop cadence/category) | **05** | reconcile with Connectors phase |

## Top risks
1. **PeerReview rework is breaking** — current request-based shape/flow replaced; touches `evaluations.ts`, peer-review components, providers. Highest-churn phase.
2. **Page deletions** — `my-feedback/`, `evidence-review/` routes + components removed; My-Feedback content must resurface inside Objectives or it's lost.
3. **mock-data shape changes** — objectives gain KR/evidence fields; selectors/analytics read objectives — verify `objAchieved`/`managerPercent` contract preserved (managerPercent now derived from KR avg).
4. **New reusable styling** — connector card grid, KR progress rows, evidence panel; promote only genuinely-shared patterns to `lib/theme/components`.

## Open questions
See end of phase-01 and phase-04.
