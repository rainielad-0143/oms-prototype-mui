"use client";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { ReceivedEvalCard } from "@/app/components/feedback/received-eval-card";
import { FeedbackHistory } from "@/app/components/feedback/feedback-history";
import { useToast } from "@/app/components/ui/app-dialog";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { getReceivedEvaluation } from "@/lib/data/selectors";

/**
 * "My Feedback" — the feedback the signed-in user has received (read-only),
 * for both roles. Port of prototype `Views["my-feedback"]` / `receivedView`.
 */
export default function MyFeedbackPage() {
  const currentUser = useCurrentUser();
  const evaluation = getReceivedEvaluation(currentUser.name);
  const { showToast, toastElement } = useToast();

  if (!evaluation) {
    return (
      <Stack spacing={2}>
        <Typography variant="interSemiBold" component="h2">
          My Feedback
        </Typography>
        <SectionCard>
          <Typography color="text.secondary" sx={{ textAlign: "center", py: 3.75 }}>
            📋 No feedback yet. Your leader hasn&apos;t finalized your feedback for this period.
          </Typography>
        </SectionCard>
      </Stack>
    );
  }

  return (
    <Stack spacing={2}>
      <Typography variant="interSemiBold" component="h2">
        My Feedback
      </Typography>
      <ReceivedEvalCard
        evaluation={evaluation}
        onAcknowledge={() => showToast("Feedback acknowledged")}
      />
      <FeedbackHistory history={evaluation.history} />
      {toastElement}
    </Stack>
  );
}
