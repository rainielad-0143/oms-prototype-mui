"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { generateAssignments, removeAssignment, seedInitialAssignments } from "@/lib/data/peer-assignments";
import { CURRENT_CYCLE, EVAL_CYCLES } from "@/lib/data/projects";
import type { EvalCycle, PeerReview, PeerReviewScore } from "@/lib/types";

type PeerReviewSessionContextValue = {
  reviews: PeerReview[];
  /** All evaluation cycles, newest first (mirrors `EVAL_CYCLES`). */
  cycles: EvalCycle[];
  /** The cycle currently selected in the UI — defaults to `CURRENT_CYCLE`. */
  cycleId: string;
  setCycle: (id: string) => void;
  /**
   * Reviewer submits per-criterion star ratings — sets `scores`, derives
   * `rating` (rounded average across criteria), and marks the assignment
   * completed.
   */
  submitReview: (id: number, scores: PeerReviewScore[]) => void;
  /**
   * (Re)generates assignments for a cycle from current project membership —
   * idempotent (`generateAssignments` skips existing reviewer/subject/cycle
   * triples), so it only appends missing pairs. Returns counts so the caller
   * can report how many were added/already existed (mirrors prototype
   * `PeerAssign.generate`'s `{added, skipped}`).
   */
  generateForCycle: (cycleId: string) => { added: number; skipped: number };
  /** Removes a single assignment (leader's per-reviewer "✕" delete). */
  removeReviewer: (id: number) => void;
};

const PeerReviewSessionContext = createContext<PeerReviewSessionContextValue | undefined>(undefined);

type PeerReviewSessionProviderProps = {
  children: React.ReactNode;
};

/**
 * Holds the session's peer-review assignments + selected cycle so mutations
 * (submitting a review, generating a new cycle's assignments) are visible
 * everywhere at once. Seeded from `seedInitialAssignments()`; never mutates
 * imported data directly (same pattern as `ObjectivesSessionProvider`).
 */
export const PeerReviewSessionProvider = ({ children }: PeerReviewSessionProviderProps) => {
  const [reviews, setReviews] = useState<PeerReview[]>(() => seedInitialAssignments());
  const [cycleId, setCycleId] = useState<string>(CURRENT_CYCLE);

  const submitReview: PeerReviewSessionContextValue["submitReview"] = (id, scores) => {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const rating = scores.length
          ? Math.round(scores.reduce((sum, s) => sum + s.rating, 0) / scores.length)
          : null;
        return { ...r, scores, rating, status: "completed" };
      }),
    );
  };

  // useCallback (not the plain-closure pattern used above) because this reads
  // `reviews` directly rather than via a setState updater, so it must be
  // re-created — and re-declared as a contextValue dependency below — whenever
  // `reviews` changes, to keep the returned counts accurate.
  const generateForCycle = useCallback<PeerReviewSessionContextValue["generateForCycle"]>(
    (targetCycleId) => {
      const result = generateAssignments(targetCycleId, reviews);
      setReviews(result.reviews);
      return { added: result.added, skipped: result.skipped };
    },
    [reviews],
  );

  const removeReviewer: PeerReviewSessionContextValue["removeReviewer"] = (id) => {
    setReviews((prev) => removeAssignment(id, prev));
  };

  const contextValue = useMemo(
    () => ({
      reviews,
      cycles: EVAL_CYCLES,
      cycleId,
      setCycle: setCycleId,
      submitReview,
      generateForCycle,
      removeReviewer,
    }),
    [reviews, cycleId, generateForCycle],
  );

  return (
    <PeerReviewSessionContext.Provider value={contextValue}>{children}</PeerReviewSessionContext.Provider>
  );
};

export function usePeerReviewSession(): PeerReviewSessionContextValue {
  const ctx = useContext(PeerReviewSessionContext);
  if (!ctx) {
    throw new Error("usePeerReviewSession must be used within a PeerReviewSessionProvider");
  }
  return ctx;
}
