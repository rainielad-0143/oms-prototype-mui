import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { PersonCell } from "@/app/components/ui/person-cell";
import { Tag } from "@/app/components/ui/tag";
import { Stars } from "@/app/components/ui/stars";
import type { PeerReview } from "@/lib/types";

export type ReviewDoneCardProps = {
  review: PeerReview;
  /**
   * Reveals who wrote the review (honoring anonymity) — used on "About Me".
   * On "To Review" the reviewer is always the current user, so the subject is
   * shown instead. Port of prototype `reviewDoneCard`.
   */
  showReviewer?: boolean;
};

export function ReviewDoneCard({ review, showReviewer = false }: ReviewDoneCardProps) {
  return (
    <SectionCard>
      <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        {showReviewer ? (
          review.anonymous ? (
            <Tag>Anonymous</Tag>
          ) : (
            <PersonCell name={review.reviewer ?? "Unknown"} />
          )
        ) : (
          <PersonCell name={review.subject} />
        )}
        <Stars value={review.rating ?? 0} />
      </Stack>
      <Stack spacing={1.5} sx={{ mt: 1.5 }}>
        <Stack spacing={0.25}>
          <Typography variant="caption" color="text.secondary">
            What went well
          </Typography>
          <Typography variant="body2" color={review.wentWell ? "text.primary" : "text.secondary"}>
            {review.wentWell || "—"}
          </Typography>
        </Stack>
        <Stack spacing={0.25}>
          <Typography variant="caption" color="text.secondary">
            What could improve
          </Typography>
          <Typography variant="body2" color={review.toImprove ? "text.primary" : "text.secondary"}>
            {review.toImprove || "—"}
          </Typography>
        </Stack>
      </Stack>
    </SectionCard>
  );
}

export default ReviewDoneCard;
