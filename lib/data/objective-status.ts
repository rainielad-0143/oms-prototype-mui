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
