# Phase 03 — Data Model + Objectives Page Rework (FOUNDATIONAL)

## Context Links
- [plan.md](plan.md) · [clarifications.md](clarifications.md) (decisions 3 & 4)
- Prototype commit `ff9a9e1` (template-based objectives, half-year history)
- Current types: `lib/types.ts` (read in planning)

## Overview
- **Priority:** High — foundational, blocks phases 04–07.
- **Status:** pending
- **Description:** Reshape the `Objective` type, reseed mock data, add shared constants + derived helpers, and rework the Objectives page (category sections, self/manager assessment blocks with locking, Mission Statement, cap-aware add). Per **decision 3** this is ONE coordinated pass — the type change plus all consumers must compile green together (see plan.md sequencing).

## Key Insights
- The type change is breaking: every read of `weight/progress/status/target/criteria` on `Objective` must be removed or replaced with the new fields / derived helpers.
- Derived helpers are PURE functions — NOT stored fields. Never persist `achieved` or `status` on the object.
- Locking rule couples self-editability to `managerPercent`: editable only while `period === PERIOD` (current) AND `managerPercent == null`.
- Org objectives added by manager (from Feedback flow, cap 3/person); Personal added by employee here (cap 5). Caps live in `LIMITS`.
- Mission Statement is per `{period}|{ownerName}` key, editable only for current period.

## Requirements

### New `Objective` shape (replaces old — `lib/types.ts`)
```ts
type ObjectiveCategory = "organization" | "personal";
type Objective = {
  id: number;
  title: string;
  owner: string;
  ownerInitials: string;
  category: ObjectiveCategory;
  period: string;              // e.g. "2026-2nd"
  description: string;
  selfPercent: number;         // 0..100
  selfReport: string;
  managerPercent: number | null;
  managerComment: string;
  evidence: Evidence[];        // KEPT (assumption A1)
};
```
**DROPPED fields:** `weight, progress, status, target, criteria`.
- `Criterion` type: remove IF no other consumer uses it (grep first).
- `ObjectiveStatus` union ("on-track"|"at-risk"|"completed"|"draft") is STILL used by `pctStatus` return + `Employee.status`/`Department` — keep the type, but it is now a derived value for objectives, not a stored field.

### New shared constants (`lib/data/objectives.ts`)
- `PERIOD: string` — current period label (e.g. `"2026-2nd"`).
- `PERIODS: string[]` — newest-first, e.g. `["2026-2nd","2026-1st","2025-2nd"]`.
- `LIMITS = { organization: 3, personal: 5 } as const`.
- `MISSION_STATEMENTS: Record<string,string>` — keyed `"{period}|{ownerName}"`.

### New derived helpers (shared util — new file `lib/data/objective-status.ts`)
```ts
objAchieved(o: Objective): number  // o.managerPercent ?? o.selfPercent ?? 0
pctStatus(pct: number): ObjectiveStatus
  // pct>=100 -> "completed"; >=70 -> "on-track"; >0 -> "at-risk"; else "draft"
```
Export from `lib/data/index.ts`. (Alternative home `lib/format.ts` acceptable; prefer dedicated file for DRY + discoverability.)

### Selectors (`lib/data/selectors.ts`)
- `objectivesByOwner(name, period?)`, `objectivesByCategory(list, category)`.
- `objectivesForPeriod(period)` (filter `o.period === period`).
- `countByCategory(owner, period, category)` → for cap checks.
- `canAddPersonal(owner, period)` → `count < LIMITS.personal && period === PERIOD`.
- `canAddOrganization(owner, period)` → `count < LIMITS.organization` (used by phase 05).

## Architecture
Data flow:
- Source of truth: `lib/data/objectives.ts` (in-memory mock array) + `MISSION_STATEMENTS`.
- Read path: page/components call selectors → render; status/achievement computed via `objAchieved`/`pctStatus` at render time.
- Write path (this phase): add personal objective (employee) mutates in-memory list within `LIMITS.personal`; edit self assessment/self report sets `selfPercent`/`selfReport` when unlocked; edit Mission Statement sets `MISSION_STATEMENTS[key]`.
- Locking: `isSelfEditable(o) = o.period === PERIOD && o.managerPercent == null`.

## Related Code Files
**Modify:**
- `lib/types.ts` — replace `Objective`, adjust `Criterion`/`ObjectiveStatus` as above.
- `lib/data/objectives.ts` — reseed to new shape; add `PERIOD/PERIODS/LIMITS/MISSION_STATEMENTS`.
- `lib/data/selectors.ts` — add category/period/cap selectors.
- `lib/data/index.ts` — export new helpers/constants.
- `app/(dashboard)/objectives/page.tsx` — org/personal sectioning, period-selector mount (phase 04), Mission Statement card, cap-aware add.
- `app/components/objectives/objectives-table.tsx` — render new fields; show `objAchieved`+`pctStatus` chip instead of stored `progress/status`; drop `weight/target`.
- `app/components/objectives/create-objective-dialog.tsx` — becomes "Add Personal Objective"; cap-aware (disabled at `LIMITS.personal`); form fields = title/description/period(current)/selfPercent/selfReport; category fixed `personal`.
- `app/components/objectives/objective-detail-dialog.tsx` — self-assessment block (selfPercent slider/input + selfReport textarea, disabled when locked, "Locked after manager evaluation" note) + manager block (read-only managerPercent/managerComment) + category + period badges; DROP weight/criteria/target UI; keep Evidence display (A1).

**Create:**
- `lib/data/objective-status.ts` — `objAchieved`, `pctStatus`.

## Implementation Steps
1. `grep -rn "\.weight\|\.progress\|\.status\|\.target\|\.criteria" app lib` scoped to Objective usages — enumerate every consumer (feeds phases 05/06/07 fix list).
2. Rewrite `Objective` in `lib/types.ts`; remove `Criterion` only if unused.
3. Create `lib/data/objective-status.ts` with `objAchieved`/`pctStatus`; export via `index.ts`.
4. Reseed `lib/data/objectives.ts`: convert each mock objective to new shape (map old `progress`→`selfPercent`, invent `selfReport`/`managerComment` from existing copy, set `category` org/personal, assign `period` from `PERIODS`, `managerPercent` null unless clearly evaluated). Add `PERIOD/PERIODS/LIMITS/MISSION_STATEMENTS`.
5. Add selectors in `selectors.ts` (category/period/cap).
6. Rework `objectives-table.tsx` reads (achieved% + derived status chip).
7. Rework `objective-detail-dialog.tsx`: self block (lock logic), manager block (read-only), category/period, drop dropped-field UI, keep evidence.
8. Rework `create-objective-dialog.tsx` → "Add Personal Objective", cap-aware.
9. Rework `objectives/page.tsx`: org section + personal section, Mission Statement card (current-period editable), mount period-selector (phase 04) — if phase 04 not yet done, stub with `PERIOD` only and wire selector in phase 04.
10. Fix all consumers found in step 1 (coordinate with phases 05/06/07) BEFORE building. Then typecheck/build green.

## Todo List
- [ ] Enumerate all dropped-field consumers (grep)
- [ ] Replace `Objective` type; adjust `Criterion`/`ObjectiveStatus`
- [ ] Create `objective-status.ts` (`objAchieved`/`pctStatus`)
- [ ] Reseed `objectives.ts` + add `PERIOD/PERIODS/LIMITS/MISSION_STATEMENTS`
- [ ] Add category/period/cap selectors
- [ ] Rework objectives-table reads
- [ ] Rework objective-detail-dialog (self/manager/lock/category/period, keep evidence)
- [ ] Rework create-objective-dialog → cap-aware Add Personal
- [ ] Rework objectives page (sections + mission statement + selector mount)
- [ ] Coordinated build green (with 05/06/07 consumer fixes)

## Success Criteria
- `lib/types.ts` has new `Objective`; no stored `weight/progress/status/target/criteria` remain.
- Objectives page shows org (≤3) + personal (≤5) sections; "Add Personal Objective" disabled at cap.
- Detail dialog: self block editable only when current period + `managerPercent==null`; shows lock note otherwise; manager block read-only.
- Mission Statement editable only for current period, keyed `{period}|{name}`.
- `objAchieved`/`pctStatus` used for all displayed status/achievement.
- Full project typecheck/build green (coordinated pass).

## Risk Assessment
- **High / High:** breaking type change cascades to Analytics/Feedback/My-Feedback → compile errors. Mitigation: single coordinated pass (decision 3); step 1 grep produces the exhaustive fix list; do not build until all consumers updated.
- **Med / Med:** mock-data remap loses semantic intent (which objectives are "evaluated"). Mitigation: derive `managerPercent` from old `finalScore`/evaluated records where they existed; default null otherwise; document mapping in commit.
- **Med / Low:** lock logic off-by-one with period equality. Mitigation: centralize `isSelfEditable`; unit-test boundary (current vs past, managerPercent null vs set).
- **Low:** `ObjectiveStatus` union accidentally deleted while it's still needed by `Employee`/`Department`. Mitigation: keep the type; only stop STORING it on Objective.

## Security Considerations
Mock/in-memory data only. No persistence, no PII beyond existing mock names. Cap enforcement is UI-level (prototype parity), not a security boundary.

## Next Steps
Blocks 04 (selector mount), 05 (manager eval writes managerPercent), 06 (received cards read self/manager), 07 (analytics helpers). Land with 07 inside the same green-build boundary.
