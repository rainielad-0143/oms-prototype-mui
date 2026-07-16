# Peer Review parity audit — app vs prototype `ba5e8f5`

Scope: Peer Review (assignment-driven). Prototype: `views-peer.js`, `peer-assignments.js`.
App: `app/(dashboard)/peer-review/page.tsx`, `app/components/peer-review/*`, `app/providers/peer-review-session-provider.tsx`, `lib/data/peer-assignments.ts`, `lib/data/peer-review-template.ts`, `lib/types.ts`.

Legend: `[DONE|PARTIAL|MISSING] item — evidence — needed`

## Structure / role-awareness
- [DONE] Employee = To Review only, NO tab switcher — page.tsx:64 (ToggleButtonGroup only when role==="leader"); leader gets To Review + Assignments (page.tsx:20-23,65-79).
- [DONE] Tab fallback guard not needed (React state, employee never sets "assignments") — page.tsx:83-95 gate assignments on role==="leader".
- [DONE] Cycle bar on To Review; hidden on leader Assignments (moves into popover) — page.tsx:60,81.
- [DONE] Cycle-scoped lists — to-review-tab.tsx:50 (`r.cycleId===cycleId`); assignmentsForLeader cycle filter peer-assignments.ts:109-112.

## To Review (employee/leader reviewer view)
- [DONE] Lists reviews where I'm reviewer; pending + "Completed by you" split — to-review-tab.tsx:50-52,105-116.
- [DONE] Completed cards show status badge, NO scores (results withheld) — review-done-card.tsx:17-25 (blue "Completed" only).
- [PARTIAL] Overdue styling — app ADDS Pending/Overdue badge + overdue-first sort + project grouping (to-review-tab.tsx:22,37,87). Prototype pending cards had NO status badge, no grouping (flat grid, views-peer.js:76-86). Divergent-but-enhancement; acceptable.
- [MISSING] "Anonymous" tag on pending card — prototype views-peer.js:81 shows `<span class="tag">Anonymous</span>` when `r.anonymous`. App pending card (to-review-tab.tsx:80-92) never surfaces anonymity. Add tag/indicator.

## Write-review dialog
- [DONE] Uses peer-review template criteria as 1–5★ ratings — write-review-dialog.tsx:22,74-84 (Stars interactive).
- [DONE] Snapshots criterion labels onto `scores` at submit — write-review-dialog.tsx:48 (`{label: c.label, rating}`); rating = rounded avg in provider submitReview (peer-review-session-provider.tsx:49-52).
- [DIVERGENT] Anonymity/subtitle — prototype header: "🕶 Anonymous — {subject} won't see who wrote this · {template name}" (views-peer.js:456). App subtitle: "results are shared with the project leader only" (write-review-dialog.tsx:70-71) — does NOT state review is anonymous to the subject, nor show template name. Core anonymization messaging lost; restore.
- [MISSING] Progress bar + "{rated} of {total} rated" + running-avg badge + submit disabled-until-complete + count in button label — prototype views-peer.js:459-483. App has none; submit always enabled, validation only via toast on click (write-review-dialog.tsx:41-52). Rebuild progress/gating.
- [MISSING] Rating word descriptors (Poor/Fair/Good/Great/Exceptional) beside stars — prototype PEER_RATING_WORDS views-peer.js:47,449. App: none.
- [MISSING] Empty-state when template has no criteria — prototype views-peer.js:452,459. App assumes CRITERIA non-empty (write-review-dialog.tsx:22). Low risk (static template always has 5) — minor.

## Leader Assignments grid
- [DONE] Row-per-employee: Result (anon avg) / Progress / Status columns — assignments-tab.tsx:166-173; assignment-row.tsx:42,71-93.
- [DONE] Result = anonymous avg rating across completed reviews — assignment-row.tsx:42,72-76.
- [DONE] Expand row → reviewer status (name + status only, no individual scores) + anonymous per-criterion aggregate — assignment-detail.tsx:52-84 (reviewer rows badge-only; criterion averages ordered by template).
- [DONE] Progress bar with completed/pending/overdue counts + status summary badge — assignment-row.tsx:83-93 (tone red/green/amber).
- [DONE] Group by subject, paginate GROUPS 10/page — assignments-tab.tsx:83-96,191-201.
- [PARTIAL] Summary stat tiles — app shows 3 (Total, Completed, Completion Rate) assignments-tab.tsx:133-141. Prototype shows 5: Total, **Pending**, Completed, **Overdue**, Completion Rate (views-peer.js:186-192). Missing Pending + Overdue tiles.
- [MISSING] Row-actions overflow "⋯" menu (View reviews / Send reminder / Reassign reviewer / View history) — prototype views-peer.js:243,506-522 + dedicated 40px grid column (views-peer.js:215). App AssignmentRow has no actions column/menu.
- [MISSING] Per-reviewer delete "✕" in expanded detail (→ PeerAssign.remove) — prototype views-peer.js:281,415-416. App AssignmentDetail reviewer rows have no delete (assignment-detail.tsx:56-61). Provider exposes no `remove`; no way to delete a single assignment.
- [PARTIAL] Assignments header subtitle — app: "{label} cycle · peer-review results & status across your team" (assignments-tab.tsx:123-125). Prototype adds "· Due {cyc.due}" (views-peer.js:267). Minor.

## Filters / search / cycle
- [DONE] Deferred apply (draft vs committed) — filter-bar.tsx:50,62-66 (draft seeded on open, committed on "Update Results"); popover writes draft only (filter-popover.tsx:57-105,110).
- [DONE] "Update Results" / "Clear" buttons — filter-popover.tsx:106-113.
- [DONE] Active-filter chips ("Filtered by", removable, cycle/project/subject/status) — filter-bar.tsx:73-89,100-109.
- [DONE] Live search (employee OR reviewer, page reset) — assignments-tab.tsx:66-77,98-101.
- [DONE] Cycle selector inside popover on Assignments (not top bar) — filter-popover.tsx:52-65; committed via onApply (assignments-tab.tsx:102-106).
- [DONE] Stale project/subject selection guard — assignments-tab.tsx:63-64.
- [NOTE] Prototype restored caret position after live-search re-render (views-peer.js:354-363); app uses controlled TextField (no re-mount), so N/A — DONE by construction.

## Data / engine
- [DONE] Assignment engine port: membersDuringCycle overlap, all-pairs idempotent generate, assignmentsForLeader, seedInitial — peer-assignments.ts:20-112 faithful to peer-assignments.js. Pure (returns new arrays), session-held in provider.
- [DONE] Anonymous flag defaulted true on generated assignments — peer-assignments.ts:67.
- [DIVERGENT] Generate toast — prototype reports added/skipped counts or idempotent no-op message (views-peer.js:332). App: generic "Assignments generated for {label}" (page.tsx:51-55); `generateForCycle` returns void so counts can't be reported. Minor.

## Request-based removal
- [DONE] Request-based components removed — `request-review-dialog.tsx`, `my-requests-tab.tsx`, `about-me-tab.tsx` deleted (git status D). No My Requests / About Me tabs.
- [PARTIAL] Legacy request-based data lingers: `lib/data/evaluations.ts` `PEER_REVIEWS` (with `requestedBy`/`wentWell`/`toImprove`) still exists and type fields remain (lib/types.ts:130,139-140). NOT consumed by peer-review (only analytics uses it: leader-analytics.tsx:26,68). Out of strict scope but a cleanup candidate.

## Anonymization (core requirement) — verified DONE
- Subject never sees who reviewed them, and never sees individual reviewer scores: To Review shows no scores (review-done-card.tsx), no About Me tab, leader detail shows reviewer STATUS only + aggregated per-criterion average (assignment-detail.tsx:56-84). Faithful.

## Minor / styling
- [NOTE] Stars uses literal hex (#f5b301/#d7dae2) — deliberate, documented gold accent distinct from status-amber (stars.tsx:5-7). Acceptable deviation.
- [NOTE] No hardcoded colors elsewhere; AssignmentDetail bg = `brand.surface2` token (assignment-detail.tsx:48).

---

## TOP GAPS (most important first)
1. [HIGH] Write-review dialog lost anonymity messaging — no "won't see who wrote this" / template name; subtitle only mentions leader visibility (write-review-dialog.tsx:70-71 vs views-peer.js:456).
2. [HIGH] Write-review progress UX missing — no progress bar, rated count, running avg, or submit gating/disable (button count) (write-review-dialog.tsx vs views-peer.js:459-483).
3. [MED] Leader row-actions overflow "⋯" menu missing entirely (View reviews / Send reminder / Reassign / History) + its grid column (views-peer.js:243,506-522).
4. [MED] Per-reviewer delete "✕" in expanded detail missing; provider has no `remove` (views-peer.js:281,415-416).
5. [MED] Assignments summary tiles reduced 5→3 — Pending & Overdue tiles dropped (assignments-tab.tsx:133-141 vs views-peer.js:186-192).
6. [MED] Rating word descriptors (Poor…Exceptional) missing from write-review (views-peer.js:47,449).
7. [LOW] "Anonymous" tag missing on To Review pending cards (views-peer.js:81).
8. [LOW] Generate toast doesn't report added/skipped counts; `generateForCycle` returns void (page.tsx:51-55 vs views-peer.js:332).
9. [LOW] Assignments header omits "· Due {date}"; write-review no-criteria empty state absent; legacy request-based `PEER_REVIEWS` data still present in evaluations.ts.

## Unresolved questions
- Are the leader row-actions ("Send reminder", "Reassign", "View history") intended to ship as mock toasts (as in prototype) or deferred to full build? Prototype treats them as mock — app dropped them entirely.
- Is single-assignment deletion (per-reviewer ✕) in scope for this parity pass, or intentionally deferred with the reassign/reminder actions?
- Should legacy `PEER_REVIEWS` + `requestedBy/wentWell/toImprove` be removed now, or left because analytics still reads them?
