// Pure data->string transform, no markup. Typed port of prototype
// `renderInsights` (views-reviews.js) minus the DOM rendering: gathers
// AI-observable facts about a team member's objectives so a leader can write
// their own feedback informed by real data — the AI never drafts feedback.
import { getObjectivesByOwner } from "@/lib/data/selectors";

/**
 * Build the ordered list of fact bullets for a subject: objective count +
 * average progress, on-track/at-risk counts, one line per objective, then up
 * to 6 evidence bullets pulled across all of their objectives. Returns `[]`
 * when the subject has no objectives yet (caller renders an empty state).
 */
export function buildInsights(subjectName: string): string[] {
  const objectives = getObjectivesByOwner(subjectName);
  if (objectives.length === 0) return [];

  const avgProgress = Math.round(
    objectives.reduce((sum, o) => sum + o.progress, 0) / objectives.length,
  );
  const onTrack = objectives.filter((o) => o.status === "on-track").length;
  const atRisk = objectives.filter((o) => o.status === "at-risk").length;

  return [
    `${objectives.length} active objective${objectives.length === 1 ? "" : "s"} · average progress ${avgProgress}%`,
    `${onTrack} on track · ${atRisk} at risk`,
    ...objectives.map((o) => `${o.title}: ${o.progress}% (${o.status.replace("-", " ")})`),
    ...objectives.flatMap((o) => o.evidence.map((e) => `${e.text} — ${e.src}`)).slice(0, 6),
  ];
}
