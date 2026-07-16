import { TODAY } from "@/lib/data/projects";
import type { PeerReview } from "@/lib/types";
import type { BadgeTone } from "@/app/components/ui/badge";

/** Derived per-review status (distinct from an assignment's own row status). */
export type AssignmentStatus = "pending" | "overdue" | "completed";

/** A status filter value — `"all"` plus every `AssignmentStatus`. */
export type AssignmentStatusFilter = "all" | AssignmentStatus;

/**
 * Derived per-review status: a pending review past the cycle's due date is
 * overdue. Port of prototype `asgStatusOf`.
 */
export function statusOf(review: PeerReview): AssignmentStatus {
  if (review.status === "completed") return "completed";
  return review.due < TODAY ? "overdue" : "pending";
}

export const STATUS_LABEL: Record<AssignmentStatus, string> = {
  pending: "Pending",
  overdue: "Overdue",
  completed: "Completed",
};

export const STATUS_TONE: Record<AssignmentStatus, BadgeTone> = {
  pending: "amber",
  overdue: "red",
  completed: "green",
};
