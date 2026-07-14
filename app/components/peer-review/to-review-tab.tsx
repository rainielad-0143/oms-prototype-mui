"use client";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { PersonCell } from "@/app/components/ui/person-cell";
import { Tag } from "@/app/components/ui/tag";
import { ReviewDoneCard } from "@/app/components/peer-review/review-done-card";
import type { PeerReview } from "@/lib/types";

export type ToReviewTabProps = {
  reviews: PeerReview[];
  currentUserName: string;
  onWriteReview: (id: number) => void;
};

/** "To Review" — requests where the current user is the reviewer. Port of prototype `toReviewTab`. */
export function ToReviewTab({ reviews, currentUserName, onWriteReview }: ToReviewTabProps) {
  const mine = reviews.filter((r) => r.reviewer === currentUserName);
  const pending = mine.filter((r) => r.status === "pending");
  const done = mine.filter((r) => r.status === "completed");

  return (
    <Stack spacing={2}>
      <Stack spacing={0.25}>
        <Typography variant="interSemiBold" component="h3">
          To Review
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {pending.length} pending · {done.length} completed
        </Typography>
      </Stack>

      <Stack spacing={1.5}>
        {pending.length === 0 ? (
          <SectionCard>
            <Typography color="text.secondary" sx={{ textAlign: "center", py: 3 }}>
              No pending reviews assigned to you.
            </Typography>
          </SectionCard>
        ) : (
          pending.map((r) => (
            <SectionCard key={r.id}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
              >
                <PersonCell
                  name={r.subject}
                  sub={`Requested by ${r.requestedBy === currentUserName ? "you" : r.requestedBy}`}
                />
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  {r.anonymous && <Tag>Anonymous</Tag>}
                  <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
                    Due {r.due}
                  </Typography>
                </Stack>
              </Stack>
              <Stack direction="row" sx={{ justifyContent: "flex-end", mt: 1.5 }}>
                <Button size="small" variant="contained" onClick={() => onWriteReview(r.id)}>
                  Write review
                </Button>
              </Stack>
            </SectionCard>
          ))
        )}
      </Stack>

      {done.length > 0 && (
        <Stack spacing={1.5}>
          <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
            Completed by you
          </Typography>
          <Stack spacing={1.5}>
            {done.map((r) => (
              <ReviewDoneCard key={r.id} review={r} />
            ))}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}

export default ToReviewTab;
