import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { CheckList } from "@/app/components/ui/check-list";
import { Badge } from "@/app/components/ui/badge";
import type { EvaluationHistoryEntry } from "@/lib/types";

/** Either a current `ReceivedEvaluation` or one of its `history[]` entries — both shapes work here. */
export type ReceivedEvalCardData = EvaluationHistoryEntry & { evaluatorRole?: string };

export type ReceivedEvalCardProps = {
  evaluation: ReceivedEvalCardData;
  /** When true, hides the Acknowledge action (used inside the history dialog). */
  inModal?: boolean;
  onAcknowledge?: () => void;
};

/**
 * Read-only evaluation card — evaluator/period header, final score + summary,
 * Strengths/Improvement Areas, Leader Comments, optional Acknowledge action.
 * Standalone: reused as-is inside `FeedbackHistory`'s "View" dialog (`inModal`).
 * Port of prototype `receivedEvalCard`.
 */
export function ReceivedEvalCard({ evaluation, inModal = false, onAcknowledge }: ReceivedEvalCardProps) {
  const strengths = evaluation.strengths.map((text) => ({ text, done: true }));
  const improvements = evaluation.improvements.map((text) => ({ text, done: false }));

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.25,
        borderColor: "divider",
        backgroundImage: (theme) =>
          `linear-gradient(180deg, ${theme.palette.brand.surface2}, ${theme.palette.background.paper})`,
      }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.5}>
          <Typography variant="interSemiBold" component="h3">
            Feedback by {evaluation.evaluator}
            {evaluation.evaluatorRole ? ` · ${evaluation.evaluatorRole}` : ""}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Period {evaluation.period} · Finalized {evaluation.finalizedOn}
          </Typography>
        </Stack>
        <Box sx={{ flexShrink: 0 }}>
          <Badge tone="green" label="Finalized" />
        </Box>
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Stack direction="row" spacing={2.5} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            textAlign: "center",
            px: 2.25,
            borderRight: 1,
            borderColor: "divider",
            flexShrink: 0,
          }}
        >
          <Typography
            component="div"
            sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.25 }}
          >
            {evaluation.finalScore}
          </Typography>
          <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12, letterSpacing: "0.04em" }}>
            Final Score
          </Typography>
        </Box>
        <Typography color="text.secondary" sx={{ flex: 1 }}>
          {evaluation.summary}
        </Typography>
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant="interSemiBoldUpper"
            color="text.secondary"
            sx={{ fontSize: 12, letterSpacing: "0.04em", display: "block", mb: 1 }}
          >
            Strengths
          </Typography>
          <CheckList items={strengths} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant="interSemiBoldUpper"
            color="text.secondary"
            sx={{ fontSize: 12, letterSpacing: "0.04em", display: "block", mb: 1 }}
          >
            Improvement Areas
          </Typography>
          <CheckList items={improvements} />
        </Grid>
      </Grid>

      <Divider sx={{ my: 2 }} />

      <Typography sx={{ fontWeight: 700 }}>Leader Comments</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.75 }}>
        {evaluation.comments}
      </Typography>

      {!inModal && (
        <Box sx={{ mt: 2, textAlign: "right" }}>
          <Button variant="contained" onClick={onAcknowledge}>
            Acknowledge
          </Button>
        </Box>
      )}
    </Paper>
  );
}

export default ReceivedEvalCard;
