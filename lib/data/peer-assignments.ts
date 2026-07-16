import type { PeerReview } from "@/lib/types";
import { EMPLOYEES } from "./employees";
import { PROJECTS, PROJECT_MEMBERSHIP_HISTORY, EVAL_CYCLES, CURRENT_CYCLE } from "./projects";
import { PEER_REVIEW_TEMPLATE } from "./peer-review-template";

// Peer-review assignment engine — pure, framework-agnostic port of the
// prototype's peer-assignments.js. Peer reviews are project-driven: when a
// cycle begins, assignments are generated automatically from project
// membership (no manual requests). Consumed by the peer-review flow in a later
// phase; nothing here mutates a global store.

const cycleById = (id: string) => EVAL_CYCLES.find((c) => c.id === id);
const empByName = (name: string) => EMPLOYEES.find((u) => u.name === name);

/**
 * Active members of a project whose membership overlaps the cycle window.
 * Overlap: joined on/before the window end AND (still a member OR left on/after
 * the window start). Inactive directory users are skipped. ISO strings compare.
 */
export function membersDuringCycle(projectId: string, cycleId: string): string[] {
  const cyc = cycleById(cycleId);
  if (!cyc) return [];
  const names = PROJECT_MEMBERSHIP_HISTORY.filter(
    (h) => h.projectId === projectId && h.from <= cyc.windowEnd && (h.to === null || h.to >= cyc.windowStart),
  ).map((h) => h.employee);
  return [...new Set(names)].filter((n) => {
    const e = empByName(n);
    return Boolean(e && e.active);
  });
}

function nextId(existing: PeerReview[]): number {
  return existing.reduce((m, x) => Math.max(m, x.id), 300) + 1;
}

const pairExists = (existing: PeerReview[], reviewer: string, subject: string, cycleId: string) =>
  existing.some((r) => r.reviewer === reviewer && r.subject === subject && r.cycleId === cycleId);

/** Result of {@link generateAssignments} — the new list plus counts mirroring the prototype's `PeerAssign.generate` `{added, skipped}`. */
export type GenerateAssignmentsResult = {
  reviews: PeerReview[];
  /** Newly-created (reviewer, subject, cycle) pairs. */
  added: number;
  /** Pairs that already existed and were left untouched. */
  skipped: number;
};

/**
 * Generate all-pairs assignments per active project for a cycle. Idempotent:
 * an existing (reviewer, subject, cycle) triple is skipped, so re-running only
 * adds missing pairs and a pair shared across two projects is created once.
 * Returns a NEW array (existing + additions) — does not mutate the input.
 */
export function generateAssignments(cycleId: string, existing: PeerReview[] = []): GenerateAssignmentsResult {
  const cyc = cycleById(cycleId);
  if (!cyc) return { reviews: existing, added: 0, skipped: 0 };
  const out = [...existing];
  let id = nextId(out);
  let added = 0;
  let skipped = 0;
  PROJECTS.filter((p) => p.active).forEach((p) => {
    const members = membersDuringCycle(p.id, cycleId);
    members.forEach((reviewer) =>
      members.forEach((subject) => {
        if (reviewer === subject) return;
        if (pairExists(out, reviewer, subject, cycleId)) {
          skipped++;
          return;
        }
        const rev = empByName(reviewer);
        const subj = empByName(subject);
        out.push({
          id: id++,
          subject,
          subjectInitials: subj?.initials ?? "?",
          reviewer,
          reviewerInitials: rev?.initials ?? "?",
          projectId: p.id,
          projectName: p.name,
          cycleId,
          status: "pending",
          due: cyc.due,
          anonymous: true,
          rating: null,
          scores: [],
        });
        added++;
      }),
    );
  });
  return { reviews: out, added, skipped };
}

/**
 * Removes a single assignment by id. Port of prototype `PeerAssign.remove`
 * (used for the per-reviewer "✕" delete in the leader's expanded detail).
 * Returns a NEW array — does not mutate the input.
 */
export function removeAssignment(id: number, reviews: PeerReview[]): PeerReview[] {
  return reviews.filter((r) => r.id !== id);
}

/**
 * Seed the initial assignment set for the current cycle, then mark a
 * representative subset completed so "About Me" and completed lists aren't
 * empty in the demo. Returns the seeded PeerReview[].
 */
export function seedInitialAssignments(): PeerReview[] {
  const { reviews } = generateAssignments(CURRENT_CYCLE);
  const labels = PEER_REVIEW_TEMPLATE.criteria.map((c) => c.label);
  const mk = (vals: number[]) => labels.map((label, i) => ({ label, rating: vals[i] }));
  const complete = (reviewer: string, subject: string, vals: number[]) => {
    const r = reviews.find((x) => x.reviewer === reviewer && x.subject === subject && x.status === "pending");
    if (!r) return;
    r.scores = mk(vals);
    r.rating = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    r.status = "completed";
  };
  // Feedback about Abdul (the demo employee's "About Me").
  complete("Maria Santos", "Abdul Palala", [5, 5, 5, 5, 4]);
  complete("Grace Lim", "Abdul Palala", [4, 5, 4, 4, 3]);
  complete("John Cruz", "Abdul Palala", [4, 4, 5, 4, 4]);
  // One Abdul already finished (his "To Review" shows a completed one too).
  complete("Abdul Palala", "Maria Santos", [5, 4, 5, 5, 4]);
  // Cross-project completion (John ↔ Lisa on Apollo).
  complete("Lisa Tan", "John Cruz", [3, 4, 4, 3, 4]);
  return reviews;
}

/**
 * Assignments for the projects a given leader leads, scoped to one cycle when
 * `cycleId` is given. Operates on a caller-supplied assignment list.
 */
export function assignmentsForLeader(reviews: PeerReview[], name: string, cycleId?: string): PeerReview[] {
  const mine = PROJECTS.filter((p) => p.lead === name).map((p) => p.id);
  return reviews.filter((r) => r.projectId != null && mine.includes(r.projectId) && (!cycleId || r.cycleId === cycleId));
}
