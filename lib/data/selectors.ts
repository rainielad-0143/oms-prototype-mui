// Data access seam: sync now, async-swappable later (e.g. once a real API
// backs this app, these signatures can return Promises without call-site
// changes if callers already `await` — for now they are plain sync reads).
import { EMPLOYEES } from "./employees";
import { OBJECTIVES } from "./objectives";
import { RECEIVED_EVALUATIONS, TEAM_EVALUATIONS } from "./evaluations";
import type { Employee, Objective, ObjectiveStatus, ReceivedEvaluation, TeamEvaluation } from "@/lib/types";

/** All objectives owned by the given person's display name. */
export function getObjectivesByOwner(name: string): Objective[] {
  return OBJECTIVES.filter((o) => o.owner === name);
}

/** All employees belonging to a department. */
export function getTeam(dept: string): Employee[] {
  return EMPLOYEES.filter((e) => e.dept === dept);
}

/** The finalized evaluation a person has received, if any. */
export function getReceivedEvaluation(name: string): ReceivedEvaluation | undefined {
  return RECEIVED_EVALUATIONS[name];
}

/** Subjects a leader can evaluate (team + peer leaders). */
export function getTeamEvaluations(): TeamEvaluation[] {
  return TEAM_EVALUATIONS;
}

/** Top `n` employees by score, descending. */
export function topPerformers(n: number): Employee[] {
  return [...EMPLOYEES].sort((a, b) => b.score - a.score).slice(0, n);
}

/** Employees at or below the given score threshold. */
export function lowPerformers(threshold: number): Employee[] {
  return EMPLOYEES.filter((e) => e.score <= threshold);
}

/** Count of objectives per status, for donut/insight-bar breakdowns. */
export function statusMix(objs: Objective[]): Record<ObjectiveStatus, number> {
  const mix: Record<ObjectiveStatus, number> = {
    "on-track": 0,
    "at-risk": 0,
    completed: 0,
    draft: 0,
  };
  for (const o of objs) {
    mix[o.status] += 1;
  }
  return mix;
}
