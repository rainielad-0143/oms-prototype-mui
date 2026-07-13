import type { AiChatCanned } from "@/lib/types";

/**
 * Ports prototype `answer(q)` from views-ai.js: lowercase the query, prefer a
 * canned entry whose `match` keywords ALL appear in the query, fall back to
 * one where SOME keyword appears, else return the fallback string.
 */
export function matchAnswer(query: string, canned: AiChatCanned[], fallback: string): string {
  const lc = query.toLowerCase();
  const hit =
    canned.find((c) => c.match.every((m) => lc.includes(m))) ??
    canned.find((c) => c.match.some((m) => lc.includes(m)));
  return hit ? hit.reply : fallback;
}
