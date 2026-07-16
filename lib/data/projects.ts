import type { EvalCycle, Project, ProjectMembership } from "@/lib/types";

// Projects & membership (mock "Central DB"). Peer review is project-driven:
// assignments are generated from who was on a project during an evaluation
// cycle. Typed port of the prototype's mock-data.js.

/** Prototype "now" — a pending review past its due date is overdue. */
export const TODAY = "2026-07-15";

export const PROJECTS: Project[] = [
  { id: "p1", name: "Titan Platform", lead: "Andre Uy", active: true },
  { id: "p2", name: "Apollo Mobile", lead: "Andre Uy", active: true },
];

// Authoritative membership record. Assignment generation reads THIS (not just
// current membership) so a mid-cycle transfer is reviewed in both projects.
//   Grace Lim joined Titan mid-cycle (recently joined — must NOT be excluded).
//   John Cruz transferred Apollo → Titan mid-cycle (must appear in BOTH).
//   Kevin Reyes is on Apollo but inactive in the directory (skipped when pairing).
export const PROJECT_MEMBERSHIP_HISTORY: ProjectMembership[] = [
  { employee: "Abdul Palala", projectId: "p1", from: "2025-06-01", to: null },
  { employee: "Maria Santos", projectId: "p1", from: "2025-06-01", to: null },
  { employee: "Grace Lim", projectId: "p1", from: "2026-01-15", to: null },
  { employee: "John Cruz", projectId: "p1", from: "2026-04-01", to: null },
  { employee: "Lisa Tan", projectId: "p2", from: "2025-06-01", to: null },
  { employee: "John Cruz", projectId: "p2", from: "2025-06-01", to: "2026-03-31" },
  { employee: "Kevin Reyes", projectId: "p2", from: "2025-06-01", to: null },
];

// Evaluation cycles run twice a year (June & December). Newest first.
export const EVAL_CYCLES: EvalCycle[] = [
  { id: "2026-h2", label: "December 2026", period: "2026-2nd", windowStart: "2026-07-01", windowEnd: "2026-12-31", due: "2027-01-31", open: false },
  { id: "2026-h1", label: "June 2026", period: "2026-1st", windowStart: "2026-01-01", windowEnd: "2026-06-30", due: "2026-07-31", open: true },
  { id: "2025-h2", label: "December 2025", period: "2025-2nd", windowStart: "2025-07-01", windowEnd: "2025-12-31", due: "2026-01-31", open: false },
];

/** The open cycle. */
export const CURRENT_CYCLE = "2026-h1";
