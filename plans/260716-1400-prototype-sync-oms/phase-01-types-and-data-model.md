# Phase 01 — Types & Data Model

**Owner:** Carlo (types) + Nico (data) · **Gates:** blocks 02–05 · **Priority:** highest

## Goal
Land every type + mock-data + pure-logic change first, so the UI phases build against a stable model. No UI in this phase.

## Prototype sources
`admin-oms/objective-okr.js`, `objective-evidence.js`, `peer-assignments.js`, `admin-connectors.js`, `mock-data.js` (diff `53032c0..1eaa8c4`).

## Files to modify
- `lib/types.ts` — add/rework types (below)
- `lib/data/objectives.ts` — seed `keyResults` + evidence fields on objectives; add `KR_SEED`/`DEMO_DEFN` demo enrichment
- `lib/data/evaluations.ts` — replace request-based peer data with cycle/project/assignment model
- `lib/data/selectors.ts` — add KR + peer-assignment selectors

## Files to create
- `lib/data/okr.ts` — `krProgress(kr)`, `deriveManagerPercent(objective)` (avg of KR managerScores, null until all scored — preserves `objAchieved`/lock contract)
- `lib/data/peer-assignments.ts` — `membersDuringCycle`, `generate(cycleId)`, `assignmentsForLeader`, `seedInitial` (idempotent all-pairs, membership-history aware)
- `lib/data/projects.ts` — `PROJECTS`, `PROJECT_MEMBERSHIP_HISTORY`, `EVAL_CYCLES`, `CURRENT_CYCLE`, `TODAY`
- `lib/data/connectors.ts` — `CONNECTORS` seed
- `lib/data/peer-review-template.ts` — `PEER_REVIEW_TEMPLATE` (criteria 1–5)

## Type changes (`lib/types.ts`)
```ts
export type KeyResult = { id: string; title: string; start: number; current: number; target: number; unit: string; managerScore: number | null };
// Objective: + keyResults: KeyResult[]; + measurement: string; + evidenceExpected: string;
//            + evidenceSources: EvidenceSource[]; + evidenceNotes: string  (evidence[] already exists)
export type Project = { id: string; name: string; lead: string; active: boolean };
export type ProjectMembership = { employee: string; projectId: string; from: string; to: string | null };
export type EvalCycle = { id: string; label: string; period: string; windowStart: string; windowEnd: string; due: string; open: boolean };
export type PeerReviewScore = { label: string; rating: number };
export type PeerReviewCriterion = { id: string; label: string; description: string };
export type PeerReviewTemplate = { name: string; criteria: PeerReviewCriterion[] };
export type Connector = { id: string; name: string; category: string; status: "connected" | "disconnected"; mcpUrl: string; token: string; tools: string[]; lastSync: string };
// PeerReview reworked (assignment-based):
//   id, subject, subjectInitials, reviewer, reviewerInitials, projectId, projectName,
//   cycleId, status: PeerReviewStatus, due, anonymous, rating: number | null, scores: PeerReviewScore[]
//   Drop request-era fields (requestedBy/note/wentWell/toImprove) — migrate usages in P04.
```

## Implementation notes
- Keep logic framework-agnostic (pure TS in `lib/data`), mirroring existing `objective-status.ts` style. Providers/hooks consume it in P03/P04.
- Peer assignment RNG-free & idempotent (matches prototype). `seedInitial` completes a representative subset for demo parity.
- `managerPercent` becomes **derived** from KR scores; confirm `lib/data/objective-status.ts` (`objAchieved`) still reads `managerPercent` unchanged.

## Todo
- [ ] Add/rework types in `lib/types.ts`
- [ ] Seed KR + evidence fields in `objectives.ts`
- [ ] Add `okr.ts`, `peer-assignments.ts`, `projects.ts`, `connectors.ts`, `peer-review-template.ts`
- [ ] Rework `evaluations.ts` peer data → assignments
- [ ] Extend `selectors.ts`; re-export new modules from `lib/data/index.ts`
- [ ] `npx tsc --noEmit` clean

## Success criteria
tsc clean; existing pages still build (objectives/analytics/reports read the extended objective shape without regressions); no UI change yet.

## Open questions
- Should `PeerReview` keep the old fields as optional for backward-compat, or hard-replace? (Recommend hard-replace — no persistence, and P04 rewrites all consumers.)
- Do current objectives in `objectives.ts` have ids matching the prototype `KR_SEED`/`DEMO_DEFN` keys (101,102,104,105,107,109,110)? If ids differ, seed must map by equivalent objectives.
