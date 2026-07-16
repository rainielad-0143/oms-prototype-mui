"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { Badge } from "@/app/components/ui/badge";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { Stars } from "@/app/components/ui/stars";
import { PEER_REVIEW_TEMPLATE } from "@/lib/data/peer-review-template";
import type { PeerReview, PeerReviewScore } from "@/lib/types";

export type WriteReviewDialogProps = {
  /** Id of the review being written, or `null` to keep the dialog closed. */
  reviewId: number | null;
  reviews: PeerReview[];
  onClose: () => void;
  onSubmit: (id: number, scores: PeerReviewScore[]) => void;
  showToast: (message: string) => void;
};

const CRITERIA = PEER_REVIEW_TEMPLATE.criteria;

/** Word shown beside a rating (index = rating - 1). Port of prototype `PEER_RATING_WORDS`. */
const RATING_WORDS = ["Poor", "Fair", "Good", "Great", "Exceptional"];

/**
 * "Write review" — rate every template criterion 1–5 stars for a pending
 * assignment; criterion labels are snapshotted onto `scores` at submit time.
 * Shows a progress bar, rated count, and running average as criteria are
 * rated, and disables Submit until every criterion has a rating. Port of
 * prototype `openPeerReview`, reworked onto the template-criteria model. The
 * parent must render this with `key={reviewId}` so ratings reset fresh for
 * each review opened (avoids syncing local state from a prop via an effect).
 */
export function WriteReviewDialog({ reviewId, reviews, onClose, onSubmit, showToast }: WriteReviewDialogProps) {
  const review = reviewId != null ? reviews.find((r) => r.id === reviewId) : undefined;

  const [ratings, setRatings] = useState<Record<string, number>>(() =>
    Object.fromEntries(CRITERIA.map((c) => [c.id, 0])),
  );

  const setRating = (id: string, value: number) => setRatings((prev) => ({ ...prev, [id]: value }));

  const total = CRITERIA.length;
  const ratedCriteria = CRITERIA.filter((c) => ratings[c.id] > 0);
  const rated = ratedCriteria.length;
  const complete = total > 0 && rated === total;
  const avg = rated ? ratedCriteria.reduce((sum, c) => sum + ratings[c.id], 0) / rated : 0;

  const handleSubmit = () => {
    if (!review || !complete) return;
    const scores: PeerReviewScore[] = CRITERIA.map((c) => ({ label: c.label, rating: ratings[c.id] }));
    onSubmit(review.id, scores);
    onClose();
    showToast(`Review submitted for ${review.subject}.`);
  };

  return (
    <AppDialog
      open={review != null}
      onClose={onClose}
      title={review ? `Review ${review.subject}` : ""}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={!complete}>
            {complete ? "Submit review" : `Submit review (${rated}/${total})`}
          </Button>
        </>
      }
    >
      {review && (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary" sx={{ mt: -1.5 }}>
            🕶 Anonymous — {review.subject} won&apos;t see who wrote this · {PEER_REVIEW_TEMPLATE.name}
          </Typography>

          {total > 0 && (
            <Stack spacing={0.75}>
              <ProgressBar value={(rated / total) * 100} tone={complete ? "green" : "neutral"} />
              <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="caption" color="text.secondary">
                  {rated} of {total} rated
                </Typography>
                {rated > 0 && <Badge tone="gray" label={`avg ${avg.toFixed(1)}`} />}
              </Stack>
            </Stack>
          )}

          <Stack spacing={2} divider={<Divider flexItem />}>
            {CRITERIA.map((c) => (
              <Stack key={c.id} spacing={0.5}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {c.label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {c.description}
                </Typography>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                  <Stars value={ratings[c.id]} onChange={(v) => setRating(c.id, v)} size={24} />
                  {ratings[c.id] > 0 && (
                    <Typography variant="caption" color="text.secondary">
                      {RATING_WORDS[ratings[c.id] - 1]}
                    </Typography>
                  )}
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Stack>
      )}
    </AppDialog>
  );
}

export default WriteReviewDialog;
