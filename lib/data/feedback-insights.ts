// Pure data->string transform, no markup. Typed port of prototype
// `renderInsights` (views-reviews.js) minus the DOM rendering: gathers
// AI-observable facts about a team member's objectives so a leader can write
// their own feedback informed by real data — the AI never drafts feedback.
import { objectivesByOwner } from "@/lib/data/selectors";
import { pctStatus } from "@/lib/data/objective-status";
import type { Objective } from "@/lib/types";

/**
 * Build the ordered list of fact bullets for a subject's CURRENT-period
 * objectives: count + average self-reported achievement, on/at-risk counts,
 * one line per objective (from `selfReport`), then up to 6 evidence bullets.
 * Returns `[]` when the subject has no current-period objectives yet
 * (caller renders an empty state).
 */
export function buildInsights(objectives: Objective[], subjectName: string, period: string): string[] {
  const mine = objectivesByOwner(objectives, subjectName, period);
  if (mine.length === 0) return [];

  const avgSelf = Math.round(mine.reduce((sum, o) => sum + o.selfPercent, 0) / mine.length);
  const onTrack = mine.filter((o) => pctStatus(o.selfPercent) === "on-track").length;
  const atRisk = mine.filter((o) => pctStatus(o.selfPercent) === "at-risk").length;

  return [
    `${mine.length} active objective${mine.length === 1 ? "" : "s"} · average self-reported achievement ${avgSelf}%`,
    `${onTrack} on track · ${atRisk} at risk`,
    ...mine.map((o) => `${o.title}: ${o.selfPercent}% — ${o.selfReport}`),
    ...mine.flatMap((o) => o.evidence.map((e) => `${e.text} — ${e.src}`)).slice(0, 6),
  ];
}
