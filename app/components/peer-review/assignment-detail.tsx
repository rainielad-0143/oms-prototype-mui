import CloseIcon from "@mui/icons-material/Close";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Badge } from "@/app/components/ui/badge";
import { Stars } from "@/app/components/ui/stars";
import { EmptyStateText } from "@/lib/theme/components";
import { PEER_REVIEW_TEMPLATE } from "@/lib/data/peer-review-template";
import { statusOf, STATUS_LABEL, STATUS_TONE } from "./assignment-status";
import type { PeerReview } from "@/lib/types";

export type AssignmentDetailProps = {
  /** All reviewer assignments for this employee, this cycle — reviewer stays anonymous. */
  items: PeerReview[];
  /** The completed subset of `items`, used for the per-criterion breakdown. */
  doneItems: PeerReview[];
  currentUserName: string;
  /** Removes a single reviewer assignment (leader's per-reviewer "✕" delete). */
  onRemoveReviewer: (id: number) => void;
};

/**
 * Expanded row detail on the leader Assignments grid: reviewer progress
 * (status only — individual scores stay anonymous), each removable via a
 * per-reviewer "✕", beside the anonymous average per template criterion
 * across completed reviews. Port of prototype `asgDetail`.
 */
export function AssignmentDetail({ items, doneItems, currentUserName, onRemoveReviewer }: AssignmentDetailProps) {
  const sums = new Map<string, { sum: number; n: number }>();
  doneItems.forEach((review) =>
    (review.scores ?? []).forEach((score) => {
      const entry = sums.get(score.label) ?? { sum: 0, n: 0 };
      entry.sum += score.rating;
      entry.n += 1;
      sums.set(score.label, entry);
    }),
  );
  const criteria = PEER_REVIEW_TEMPLATE.criteria
    .filter((c) => sums.has(c.label))
    .map((c) => {
      const entry = sums.get(c.label)!;
      return { label: c.label, average: entry.sum / entry.n };
    });

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gap: 3,
        bgcolor: "brand.surface2",
        p: 2,
      }}
    >
      <Stack spacing={1}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          Reviewers · {items.length}
        </Typography>
        {items.map((review) => (
          <Stack key={review.id} direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="body2">{review.reviewer === currentUserName ? "You" : review.reviewer}</Typography>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
              <Badge tone={STATUS_TONE[statusOf(review)]} label={STATUS_LABEL[statusOf(review)]} />
              <IconButton
                size="small"
                aria-label={`Remove ${review.reviewer ?? "reviewer"}'s assignment`}
                onClick={() => onRemoveReviewer(review.id)}
              >
                <CloseIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Stack>
          </Stack>
        ))}
      </Stack>
      <Stack spacing={1}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          Result by criterion · anonymous
        </Typography>
        {criteria.length ? (
          criteria.map((c) => (
            <Stack key={c.label} direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="body2" color="text.secondary">
                {c.label}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Stars value={Math.round(c.average)} size={16} />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {c.average.toFixed(1)}
                </Typography>
              </Stack>
            </Stack>
          ))
        ) : (
          <EmptyStateText sx={{ py: 0.5, textAlign: "left" }}>No completed reviews yet.</EmptyStateText>
        )}
      </Stack>
    </Box>
  );
}

export default AssignmentDetail;
