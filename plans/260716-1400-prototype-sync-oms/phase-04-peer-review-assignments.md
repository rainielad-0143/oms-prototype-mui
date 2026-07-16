# Phase 04 — Peer Review Rework (assignment-driven)

**Owner:** Nico · **Gates:** after P01 · **Highest-churn / breaking**

## Prototype sources
`admin-oms/peer-assignments.js`, `views-peer.js` (+504), `views-reviews.js` (−85).

## Core change
Peer review moves from **manual request-based** to **cycle/project assignment-based**:
- Assignments auto-generated per evaluation cycle from `PROJECT_MEMBERSHIP_HISTORY` (all-pairs within a project, membership-window aware). No "request a review" flow.
- Cycles run twice yearly; everything scoped by `cycleId`. `CURRENT_CYCLE` is the open one.
- Reviewers rate each template criterion 1–5 (stars); labels snapshotted onto the review at submit.

## Files
- Modify: `app/(dashboard)/peer-review/page.tsx`; tabs `to-review-tab.tsx`, `my-requests-tab.tsx` → rework to **assignments** (rename to `to-review-tab` = assignments assigned to me; `about-me-tab.tsx` = reviews received about me; add completed list), `write-review-dialog.tsx` (criteria stars + snapshot), peer-review state/provider (cycle selector, assignments from `peer-assignments.ts`).
- Delete: `request-review-dialog.tsx` (no manual requests), `my-requests-tab.tsx` if fully superseded.
- Reuse: `stars.tsx` (rating), `PersonCell`, `Badge` (status: pending/completed/overdue), `AppDialog`, `PeriodSelector` pattern for cycle selection.

## UI structure (from views-peer.js)
- **Cycle selector** at top (from `EVAL_CYCLES`, default `CURRENT_CYCLE`).
- **Employee view:** "To Review" (my pending/overdue assignments for the cycle, grouped by project) + "About Me" (completed reviews received) + my completed.
- **Leader view:** assignments across projects they lead (`assignmentsForLeader`) — progress/coverage per project; ability to (re)generate/seed assignments for a cycle.
- Overdue = `status==="pending" && due < TODAY`.

## Data/logic (from P01)
`membersDuringCycle`, `generate`, `assignmentsForLeader`, `seedInitial`, `PEER_REVIEW_TEMPLATE`. State layer wires submit → set `scores`+`rating`+`status="completed"`.

## Reusable-styling note
Assignment row / criterion-rating row may repeat → keep feature-local unless reused. No new `lib/theme/components` expected.

## Todo
- [ ] Cycle selector + cycle-scoped assignment lists (employee + leader)
- [ ] Rework tabs to assignment model; overdue styling
- [ ] `write-review-dialog` → template criteria stars + snapshot on submit
- [ ] Peer-review state/provider on `peer-assignments.ts`
- [ ] Delete request-based components
- [ ] `npx tsc --noEmit` + `npx next build`

## Success criteria
No manual requests; assignments auto-appear per cycle/project; membership-window rules honored (transfers reviewed in both projects; inactive skipped); ratings via template criteria; About Me shows received; matches prototype.

## Open questions
- Current app has no `PROJECTS`/cycle concept in state — confirm a new `peer-review-session-provider` (mirroring `objectives-session-provider`) is acceptable vs extending an existing provider. (Recommend new provider.)
- Is the leader "generate assignments" action needed in UI, or is `seedInitial` at load enough for the demo? (Prototype exposes generate; recommend include a leader "Generate for cycle" button.)

---

## Delta v2 changes (`1eaa8c4..82c761f`) — supersede the v1 About-Me design
The prototype tightened peer-review confidentiality **after** v1 was planned. Build to **v2** directly — do NOT build the v1 "About Me" tab.

- **Results withheld from everyone but the Leader.** No "About Me" tab. Employees see **To Review only** — render bare, with **no tab switcher** (a lone tab is pointless). Completed-review cards show **only a "Completed" status badge, no scores**.
- **Employee tabs:** To Review only. **Leader tabs:** To Review · Assignments (no About Me).
- **Assignments grid (leader) reworked to a results+status grid:**
  - One row per employee: **Result** column = anonymous **avg rating** (stars + `x.x`) across their completed reviews ("Awaiting results" until any complete) · Progress · Status.
  - Expanded row shows **reviewer progress (status only, still anonymous)** + **anonymous per-criterion breakdown** (avg per template criterion).
  - Filters moved into a **popover** (⚙ Filters): Cycle · Project · Employee · Status — edits go to a **draft**, committed only on **"Update Results"** (deferred apply). Search stays **live** (preserve caret position). Removable **"Filtered by"** chips reflect committed filters. Replaces the old saved-views chip row (`asgApplyView`).
  - Cycle selector lives **inside** the Filters popover on Assignments (top `peerCycleBar` shows only on To Review).
- `styles.css`: `.filter-bar/-wrap/-panel/-field/-actions/-chips/-chip` — reuse MUI `Popover`/`Menu` + `Chip`; keep feature-local.

### Todo (v2 — replaces v1 About-Me todos)
- [ ] Employee: To Review only, no tab bar; completed cards = status badge, no scores
- [ ] Leader Assignments grid: Result (anon avg) + Progress + Status; expand → reviewer status + per-criterion anon breakdown
- [ ] Filters popover (draft + Update Results deferred-apply) + live search + active-filter chips
- [ ] Cycle selector inside popover on Assignments
