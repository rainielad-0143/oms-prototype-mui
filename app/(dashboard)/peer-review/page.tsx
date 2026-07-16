"use client";

import type { MouseEvent } from "react";
import { useMemo, useState } from "react";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useToast } from "@/app/components/ui/app-dialog";
import { PEER_REVIEWS } from "@/lib/data/evaluations";
import { EMPLOYEES } from "@/lib/data/employees";
import { ToReviewTab } from "@/app/components/peer-review/to-review-tab";
import { MyRequestsTab } from "@/app/components/peer-review/my-requests-tab";
import { AboutMeTab } from "@/app/components/peer-review/about-me-tab";
import { WriteReviewDialog } from "@/app/components/peer-review/write-review-dialog";
import { RequestReviewDialog, type RequestReviewInput } from "@/app/components/peer-review/request-review-dialog";
import type { PeerReview } from "@/lib/types";
import { PageStack } from "@/lib/theme/components";

type PeerTab = "to-review" | "my-requests" | "about-me";

const TABS: { id: PeerTab; label: string }[] = [
  { id: "to-review", label: "To Review" },
  { id: "my-requests", label: "My Requests" },
  { id: "about-me", label: "About Me" },
];

/**
 * Peer Review — three tabs, all from the current user's perspective: reviews
 * to write, reviews requested, and completed feedback about the user.
 * Port of prototype `Views.peer`. State is local (not persisted) so submitting
 * a review or requesting one updates the UI within the session.
 */
export default function PeerReviewPage() {
  const currentUser = useCurrentUser();
  const me = currentUser.name;
  const { showToast, toastElement } = useToast();

  const [reviews, setReviews] = useState<PeerReview[]>(() => PEER_REVIEWS.map((r) => ({ ...r })));
  const [tab, setTab] = useState<PeerTab>("to-review");
  const [writeReviewId, setWriteReviewId] = useState<number | null>(null);
  const [requestOpen, setRequestOpen] = useState(false);

  const activeEmployees = useMemo(() => EMPLOYEES.filter((e) => e.active), []);

  const handleTabChange = (_event: MouseEvent<HTMLElement>, next: PeerTab | null) => {
    if (next) setTab(next);
  };

  const handleSubmitReview = (
    id: number,
    input: { rating: number; wentWell: string; toImprove: string },
  ) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, ...input, status: "completed" } : r)));
  };

  const handleRequestReview = (input: RequestReviewInput) => {
    const subjectEmployee = EMPLOYEES.find((e) => e.name === input.subject);
    const reviewerEmployee = EMPLOYEES.find((e) => e.name === input.reviewer);
    setReviews((prev) => {
      const nextId = prev.reduce((max, r) => Math.max(max, r.id), 0) + 1;
      const created: PeerReview = {
        id: nextId,
        subject: input.subject,
        subjectInitials: subjectEmployee?.initials ?? "?",
        reviewer: input.reviewer,
        reviewerInitials: reviewerEmployee?.initials ?? "?",
        requestedBy: me,
        status: "pending",
        due: input.due,
        anonymous: input.anonymous,
      };
      return [...prev, created];
    });
  };

  return (
    <PageStack spacing={2}>
      <ToggleButtonGroup
        exclusive
        value={tab}
        onChange={handleTabChange}
        size="small"
        aria-label="Peer review tabs"
        sx={{ alignSelf: "flex-start" }}
      >
        {TABS.map((t) => (
          <ToggleButton key={t.id} value={t.id} aria-label={t.label}>
            {t.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {tab === "to-review" && (
        <ToReviewTab reviews={reviews} currentUserName={me} onWriteReview={setWriteReviewId} />
      )}
      {tab === "my-requests" && (
        <MyRequestsTab reviews={reviews} currentUserName={me} onRequestReview={() => setRequestOpen(true)} />
      )}
      {tab === "about-me" && <AboutMeTab reviews={reviews} currentUserName={me} />}

      <WriteReviewDialog
        key={writeReviewId ?? "closed"}
        reviewId={writeReviewId}
        reviews={reviews}
        onClose={() => setWriteReviewId(null)}
        onSubmit={handleSubmitReview}
        showToast={showToast}
      />
      <RequestReviewDialog
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        onSubmit={handleRequestReview}
        employees={activeEmployees}
        currentUserName={me}
        showToast={showToast}
      />

      {toastElement}
    </PageStack>
  );
}
