import Stack from "@mui/material/Stack";
import { SectionCard } from "@/app/components/ui/section-card";
import { PersonCell } from "@/app/components/ui/person-cell";
import { Badge } from "@/app/components/ui/badge";
import type { PeerReview } from "@/lib/types";

export type ReviewDoneCardProps = {
  review: PeerReview;
};

/**
 * A completed assignment on "Completed by you" — subject + a "Completed"
 * status badge only. Results (scores) are withheld from everyone but the
 * project leader (v2 confidentiality), so this card never renders a rating.
 * Port of prototype `reviewDoneCard`, reworked for the assignment model.
 */
export function ReviewDoneCard({ review }: ReviewDoneCardProps) {
  return (
    <SectionCard>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <PersonCell
          name={review.subject}
          sub={review.projectName ? `Project · ${review.projectName}` : undefined}
        />
        <Badge tone="blue" label="Completed" />
      </Stack>
    </SectionCard>
  );
}

export default ReviewDoneCard;
