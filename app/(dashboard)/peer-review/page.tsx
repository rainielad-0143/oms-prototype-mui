"use client";

import type { MouseEvent } from "react";
import { useMemo, useState } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useRole } from "@/app/providers/role-provider";
import { useToast } from "@/app/components/ui/app-dialog";
import { usePeerReviewSession } from "@/app/providers/peer-review-session-provider";
import { assignmentsForLeader } from "@/lib/data/peer-assignments";
import { ToReviewTab } from "@/app/components/peer-review/to-review-tab";
import { AssignmentsTab } from "@/app/components/peer-review/assignments-tab";
import { WriteReviewDialog } from "@/app/components/peer-review/write-review-dialog";
import { CycleSelector } from "@/app/components/peer-review/cycle-selector";
import { PageStack } from "@/lib/theme/components";

type PeerTab = "to-review" | "assignments";

const LEADER_TABS: { id: PeerTab; label: string }[] = [
  { id: "to-review", label: "To Review" },
  { id: "assignments", label: "Assignments" },
];

/**
 * Peer Review — assignment-based (cycle/project-driven), v2 confidentiality:
 * results are withheld from everyone but the leader. Employees see "To
 * Review" only, rendered with no tab switcher; leaders get "To Review" +
 * "Assignments". Port of prototype `Views.peer`, reworked off the old
 * request-based flow onto `peer-assignments.ts`.
 */
export default function PeerReviewPage() {
  const currentUser = useCurrentUser();
  const { role } = useRole();
  const me = currentUser.name;
  const { showToast, toastElement } = useToast();
  const { reviews, cycles, cycleId, setCycle, submitReview, generateForCycle, removeReviewer } =
    usePeerReviewSession();

  const [tab, setTab] = useState<PeerTab>("to-review");
  const [writeReviewId, setWriteReviewId] = useState<number | null>(null);

  const handleTabChange = (_event: MouseEvent<HTMLElement>, next: PeerTab | null) => {
    if (next) setTab(next);
  };

  const leaderAssignments = useMemo(
    () => (role === "leader" ? assignmentsForLeader(reviews, me, cycleId) : []),
    [role, reviews, me, cycleId],
  );

  const handleGenerateAssignments = () => {
    const { added, skipped } = generateForCycle(cycleId);
    const cycleLabel = cycles.find((c) => c.id === cycleId)?.label ?? cycleId;
    const message = added
      ? `Generated ${added} new assignment${added === 1 ? "" : "s"}${
          skipped ? `, ${skipped} already existed` : ""
        } for ${cycleLabel}.`
      : `All assignments already generated for ${cycleLabel} — nothing to add.`;
    showToast(message);
  };

  // v2: the top cycle bar only appears on "To Review" — on the leader's
  // "Assignments" tab the cycle picker moves inside the Filters popover
  // (Phase 04-B).
  const showCycleBar = role === "employee" || tab === "to-review";

  return (
    <PageStack spacing={2}>
      {role === "leader" && (
        <ToggleButtonGroup
          exclusive
          value={tab}
          onChange={handleTabChange}
          size="small"
          aria-label="Peer review tabs"
          sx={{ alignSelf: "flex-start" }}
        >
          {LEADER_TABS.map((t) => (
            <ToggleButton key={t.id} value={t.id} aria-label={t.label}>
              {t.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      )}

      {showCycleBar && <CycleSelector cycles={cycles} value={cycleId} onChange={setCycle} />}

      {(role === "employee" || tab === "to-review") && (
        <ToReviewTab reviews={reviews} currentUserName={me} cycleId={cycleId} onWriteReview={setWriteReviewId} />
      )}
      {role === "leader" && tab === "assignments" && (
        <AssignmentsTab
          reviews={leaderAssignments}
          cycles={cycles}
          cycleId={cycleId}
          onCycleChange={setCycle}
          currentUserName={me}
          onGenerate={handleGenerateAssignments}
          onRemoveReviewer={removeReviewer}
          showToast={showToast}
        />
      )}

      <WriteReviewDialog
        key={writeReviewId ?? "closed"}
        reviewId={writeReviewId}
        reviews={reviews}
        onClose={() => setWriteReviewId(null)}
        onSubmit={submitReview}
        showToast={showToast}
      />

      {toastElement}
    </PageStack>
  );
}
