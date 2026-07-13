import type { ObjectiveStatus } from "@/lib/types";
import { Badge, type BadgeTone } from "./badge";

export type StatusChipStatus = ObjectiveStatus | "pending";

export type StatusChipProps = {
  status: StatusChipStatus;
};

const LABELS: Record<StatusChipStatus, string> = {
  "on-track": "On Track",
  "at-risk": "At Risk",
  completed: "Completed",
  draft: "Draft",
  pending: "Pending",
};

// Prototype `statusBadge` mapping: on-track→green, at-risk/pending→amber,
// completed→blue, draft→gray.
const TONES: Record<StatusChipStatus, BadgeTone> = {
  "on-track": "green",
  "at-risk": "amber",
  completed: "blue",
  draft: "gray",
  pending: "amber",
};

/** Replaces prototype `UI.statusBadge` / `.badge`. Delegates to shared Badge. */
export function StatusChip({ status }: StatusChipProps) {
  return <Badge tone={TONES[status] ?? "gray"} label={LABELS[status] ?? status} />;
}

export default StatusChip;
