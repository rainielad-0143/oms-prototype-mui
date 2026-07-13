import { Box, Button, Divider, Stack, TextField, Typography } from "@mui/material";
import { CheckList } from "@/app/components/ui/check-list";
import { SectionCard } from "@/app/components/ui/section-card";
import { buildInsights } from "@/lib/data/feedback-insights";
import { MANAGER_REVIEW } from "@/lib/data/evaluations";

export type FeedbackEditorProps = {
  subjectName: string;
  insightsShown: boolean;
  onGenerateInsights: () => void;
  overrideScore: string;
  onOverrideScoreChange: (value: string) => void;
  feedbackText: string;
  onFeedbackTextChange: (value: string) => void;
  onFinalize: () => void;
};

/**
 * "Give Feedback: {name}" — on-demand AI Insights (facts only, no drafted
 * feedback), final score + free-text feedback, Finalize action. Port of
 * prototype `teamEditor` + `renderInsights`.
 */
export function FeedbackEditor({
  subjectName,
  insightsShown,
  onGenerateInsights,
  overrideScore,
  onOverrideScoreChange,
  feedbackText,
  onFeedbackTextChange,
  onFinalize,
}: FeedbackEditorProps) {
  const insights = insightsShown ? buildInsights(subjectName) : [];

  return (
    <SectionCard title={`Give Feedback: ${subjectName}`} hint={MANAGER_REVIEW.period}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 1.25 }}>
        <Typography
          variant="interBoldUpper"
          sx={{ color: "primary.main", fontSize: 12, letterSpacing: "0.05em" }}
        >
          ✦ AI Insights
        </Typography>
        <Button size="small" variant="outlined" onClick={onGenerateInsights}>
          {insightsShown ? "↻ Regenerate" : "✦ Generate AI Insights"}
        </Button>
      </Stack>

      {insightsShown ? (
        insights.length > 0 ? (
          <>
            <CheckList items={insights.map((text) => ({ text, done: true }))} />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Objective data gathered by AI. Use it to inform the feedback you write below — AI does not
              draft feedback.
            </Typography>
          </>
        ) : (
          <Typography sx={{ color: "text.secondary", textAlign: "center", py: 2.75 }}>
            No objective data available for {subjectName} yet.
          </Typography>
        )
      ) : (
        <Box sx={{ py: 2.75, px: 2.75, textAlign: "center" }}>
          <Typography color="text.secondary">
            Click <strong>Generate AI Insights</strong> to gather supporting data and observations for{" "}
            {subjectName}.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            AI gathers facts only — you write the feedback.
          </Typography>
        </Box>
      )}

      <Divider sx={{ my: 2 }} />

      <TextField
        label="Final score"
        type="number"
        fullWidth
        size="small"
        value={overrideScore}
        onChange={(e) => onOverrideScoreChange(e.target.value)}
        placeholder="Enter score (0–100)"
        slotProps={{ htmlInput: { min: 0, max: 100 } }}
        sx={{ mb: 2 }}
      />
      <TextField
        label="Your Feedback"
        fullWidth
        multiline
        minRows={4}
        value={feedbackText}
        onChange={(e) => onFeedbackTextChange(e.target.value)}
        placeholder={`Write your feedback for ${subjectName}…`}
        sx={{ mb: 2 }}
      />

      <Box sx={{ textAlign: "right" }}>
        <Button variant="contained" onClick={onFinalize}>
          Finalize Feedback
        </Button>
      </Box>
    </SectionCard>
  );
}

export default FeedbackEditor;
