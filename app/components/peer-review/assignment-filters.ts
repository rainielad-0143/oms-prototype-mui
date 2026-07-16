import type { AssignmentStatusFilter } from "./assignment-status";

/** Committed filters for the leader Assignments grid (cycle excluded — see `AssignmentFilterDraft`). */
export type AssignmentFilters = {
  /** Project name, or `"all"`. */
  project: string;
  /** Employee (subject) name, or `"all"`. */
  subject: string;
  status: AssignmentStatusFilter;
};

export const DEFAULT_ASSIGNMENT_FILTERS: AssignmentFilters = {
  project: "all",
  subject: "all",
  status: "all",
};

/**
 * The Filters popover's working copy — `AssignmentFilters` plus the cycle,
 * since cycle selection also lives inside the popover on Assignments (v2) and
 * is only committed on "Update Results".
 */
export type AssignmentFilterDraft = AssignmentFilters & {
  cycleId: string;
};
