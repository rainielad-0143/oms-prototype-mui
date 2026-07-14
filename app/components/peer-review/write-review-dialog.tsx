"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { Stars } from "@/app/components/ui/stars";
import type { PeerReview } from "@/lib/types";

export type WriteReviewDialogProps = {
  /** Id of the review being written, or `null` to keep the dialog closed. */
  reviewId: number | null;
  reviews: PeerReview[];
  onClose: () => void;
  onSubmit: (id: number, input: { rating: number; wentWell: string; toImprove: string }) => void;
  showToast: (message: string) => void;
};

/**
 * "Write review" — rate + write feedback for a pending "To Review" item.
 * Port of prototype `openPeerReview`. The parent must render this with
 * `key={reviewId}` so the form re-seeds fresh state for each review opened
 * (avoids syncing local state from a prop via an effect).
 */
export function WriteReviewDialog({ reviewId, reviews, onClose, onSubmit, showToast }: WriteReviewDialogProps) {
  const review = reviewId != null ? reviews.find((r) => r.id === reviewId) : undefined;

  const [rating, setRating] = useState(review?.rating ?? 0);
  const [wentWell, setWentWell] = useState(review?.wentWell ?? "");
  const [toImprove, setToImprove] = useState(review?.toImprove ?? "");

  const handleSubmit = () => {
    if (!review) return;
    if (rating <= 0) {
      showToast("Please give a star rating before submitting.");
      return;
    }
    onSubmit(review.id, { rating, wentWell: wentWell.trim(), toImprove: toImprove.trim() });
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
          <Button variant="contained" onClick={handleSubmit}>
            Submit review
          </Button>
        </>
      }
    >
      {review && (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary" sx={{ mt: -1.5 }}>
            {review.anonymous ? "Your name is hidden from the subject." : "Shared with your name."}
          </Typography>
          <Stack spacing={0.75}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Rating
            </Typography>
            <Stars value={rating} onChange={setRating} size={24} />
          </Stack>
          <TextField
            label="What went well"
            placeholder="Strengths, wins, things to keep doing…"
            value={wentWell}
            onChange={(e) => setWentWell(e.target.value)}
            multiline
            minRows={3}
            fullWidth
          />
          <TextField
            label="What could improve"
            placeholder="Constructive, specific suggestions…"
            value={toImprove}
            onChange={(e) => setToImprove(e.target.value)}
            multiline
            minRows={3}
            fullWidth
          />
        </Stack>
      )}
    </AppDialog>
  );
}

export default WriteReviewDialog;
