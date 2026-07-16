import type { KeyResult, Objective } from "@/lib/types";

// OKR computation helpers — pure, framework-agnostic (mirrors the prototype's
// objective-okr.js math). Consumed by the objectives UI in a later phase.

/**
 * Key-result progress as a 0–100 integer:
 * (current − start) / (target − start), clamped. Handles descending metrics
 * (e.g. reduce escapes 8 → 2) since the denominator can be negative.
 */
export function krProgress(kr: KeyResult): number {
  if (kr.target === kr.start) return kr.current >= kr.target ? 100 : 0;
  const p = Math.round(((kr.current - kr.start) / (kr.target - kr.start)) * 100);
  return Math.max(0, Math.min(100, p));
}

/**
 * Objective manager % = average of its key results' `managerScore`s, but only
 * once EVERY key result is scored (mirrors the old "manager has evaluated"
 * lock). Returns null otherwise — preserving the `managerPercent` contract that
 * `objective-status.ts` and the self-assessment lock rely on.
 */
export function deriveManagerPercent(objective: Objective): number | null {
  const krs = objective.keyResults ?? [];
  if (!krs.length || krs.some((k) => k.managerScore == null)) return null;
  return Math.round(krs.reduce((sum, k) => sum + (k.managerScore ?? 0), 0) / krs.length);
}
