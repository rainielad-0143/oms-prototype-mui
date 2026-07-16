// Pure derived-value helpers for the objective self/manager assessment model.
// Achievement and status are NEVER stored on an Objective — they're computed
// at render time so the self/manager percentages stay the single source of
// truth. Typed port of prototype `UI.objAchieved` / `UI.pctStatus` (app.js).
import type { Objective, ObjectiveStatus } from "@/lib/types";

/** Manager evaluation wins once it exists; otherwise the self-reported percent. */
export function objAchieved(o: Objective): number {
  return o.managerPercent ?? o.selfPercent ?? 0;
}

export function pctStatus(pct: number): ObjectiveStatus {
  if (pct >= 100) return "completed";
  if (pct >= 70) return "on-track";
  if (pct > 0) return "at-risk";
  return "draft";
}

/** Self-assessment is editable only for the current period, before a manager evaluates it. */
export function isSelfEditable(o: Objective, currentPeriod: string): boolean {
  return o.period === currentPeriod && o.managerPercent == null;
}

/** "2026-2nd" -> "2027-1st"; "2026-1st" -> "2026-2nd". Newest-first PERIODS convention. */
export function nextPeriodLabel(period: string): string {
  const match = /^(\d{4})-(1st|2nd)$/.exec(period);
  if (!match) return period;
  const [, yearStr, half] = match;
  const year = Number(yearStr);
  return half === "2nd" ? `${year + 1}-1st` : `${year}-2nd`;
}

/** Next id for a newly created objective — one past the current max. */
export function nextObjectiveId(objectives: Objective[]): number {
  return objectives.reduce((max, o) => Math.max(max, o.id), 0) + 1;
}

/**
 * Default target-date label for a half-year period ("2026-2nd" -> "Dec 31,
 * 2026"). Objectives without an explicit `targetDate` fall back to this.
 * Mirrors prototype `UI.periodEnd` (app.js).
 */
export function periodEnd(period: string): string {
  const match = /^(\d{4})-(1st|2nd)$/.exec(period);
  if (!match) return period;
  const [, yearStr, half] = match;
  return half === "1st" ? `Jun 30, ${yearStr}` : `Dec 31, ${yearStr}`;
}

/**
 * A freshly-created objective before its owner has ever self-assessed it
 * (matches the create flow's zero-percent/empty-report defaults). Lets the
 * UI show "Not evaluated yet" instead of an indistinguishable "0% ·
 * self-assessed" for objectives no one has touched. `selfPercent` stays a
 * plain `number` on `Objective` (not nullable) to avoid a wider ripple —
 * this is a display-only heuristic, mirrors prototype's `selfPercent == null`
 * check where the app instead seeds/keeps a real 0.
 */
export function selfNeverEvaluated(o: Objective): boolean {
  return o.selfPercent === 0 && o.selfReport.trim() === "";
}
