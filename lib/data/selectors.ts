// Data access seam: sync now, async-swappable later (e.g. once a real API
// backs this app, these signatures can return Promises without call-site
// changes if callers already `await` — for now they are plain sync reads).
//
// Objective-related selectors are pure functions over an `objectives` array
// rather than importing the mock data directly, because objectives are
// mutable session state (`ObjectivesSessionProvider`) — every reader needs
// to see the same live-evaluated/self-locked data.
import { EMPLOYEES } from "./employees";
import { pctStatus, objAchieved } from "./objective-status";
import type { Employee, Objective, ObjectiveCategory, ObjectiveStatus } from "@/lib/types";

/**
 * Objectives owned by the given person's display name, optionally scoped to
 * one period. Excludes archived objectives — mirrors the prototype's `mine`
 * (`views-objectives.js`) and its analytics/admin equivalents, which all
 * filter `!o.archived` before computing scores or lists. Use the raw
 * `objectives` array directly if archived items are specifically needed
 * (e.g. the Archived section on My Objectives).
 */
export function objectivesByOwner(objectives: Objective[], name: string, period?: string): Objective[] {
  return objectives.filter(
    (o) => o.owner === name && !o.archived && (period === undefined || o.period === period),
  );
}

/** Objectives scoped to a single half-year period. */
export function objectivesForPeriod(objectives: Objective[], period: string): Objective[] {
  return objectives.filter((o) => o.period === period);
}

/** Split a list into just the org or personal objectives. */
export function objectivesByCategory(objectives: Objective[], category: ObjectiveCategory): Objective[] {
  return objectives.filter((o) => o.category === category);
}

/** How many of `owner`'s objectives in `period` fall under `category` — for cap checks. */
export function countByCategory(
  objectives: Objective[],
  owner: string,
  period: string,
  category: ObjectiveCategory,
): number {
  // Excludes archived — mirrors the prototype, where archived objectives no
  // longer occupy a personal/organization cap slot.
  return objectives.filter(
    (o) => o.owner === owner && o.period === period && o.category === category && !o.archived,
  ).length;
}

/** All employees belonging to a department. */
export function getTeam(dept: string): Employee[] {
  return EMPLOYEES.filter((e) => e.dept === dept);
}

/**
 * Employees assigned to `leaderName` for evaluation — driven by Admin ▸ Users
 * → Assign Evaluator (`Employee.evaluators`). Excludes the leader themselves.
 * Port of prototype `assignedList` (views-reviews.js).
 */
export function employeesAssignedTo(leaderName: string): Employee[] {
  return EMPLOYEES.filter((e) => e.name !== leaderName && (e.evaluators ?? []).includes(leaderName));
}

/** Top `n` employees by score, descending. */
export function topPerformers(n: number): Employee[] {
  return [...EMPLOYEES].sort((a, b) => b.score - a.score).slice(0, n);
}

/** Employees at or below the given score threshold. */
export function lowPerformers(threshold: number): Employee[] {
  return EMPLOYEES.filter((e) => e.score <= threshold);
}

/** Count of objectives per derived status, for donut/insight-bar breakdowns. */
export function statusMix(objs: Objective[]): Record<ObjectiveStatus, number> {
  const mix: Record<ObjectiveStatus, number> = {
    "on-track": 0,
    "at-risk": 0,
    completed: 0,
    draft: 0,
  };
  for (const o of objs) {
    mix[pctStatus(objAchieved(o))] += 1;
  }
  return mix;
}
