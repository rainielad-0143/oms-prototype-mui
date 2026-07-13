import { Box, Button, Stack, Typography } from "@mui/material";
import { CheckList } from "@/app/components/ui/check-list";
import { SectionCard } from "@/app/components/ui/section-card";
import { buildInsights } from "@/lib/data/feedback-insights";
import type { Objective } from "@/lib/types";

export type FeedbackEditorProps = {
  subjectName: string;
  objectives: Objective[];
  period: string;
  insightsShown: boolean;
  onGenerateInsights: () => void;
};

/**
 * "AI Insights" — on-demand, data-only fact summary drawn from the member's
 * self-reported achievement to inform the manager's evaluation. The AI never
 * drafts feedback. Port of prototype `aiInsightsCard` / `renderInsights`.
 */
export function FeedbackEditor({
  subjectName,
  objectives,
  period,
  insightsShown,
  onGenerateInsights,
}: FeedbackEditorProps) {
  const insights = insightsShown ? buildInsights(objectives, subjectName, period) : [];

  return (
    <SectionCard title="✦ AI Insights" hint={period}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "flex-end", mb: 1.25 }}>
        <Button size="small" variant="outlined" onClick={onGenerateInsights}>
          {insightsShown ? "↻ Regenerate" : "✦ Generate AI Insights"}
        </Button>
      </Stack>

      {insightsShown ? (
        insights.length > 0 ? (
          <>
            <CheckList items={insights.map((text) => ({ text, done: true }))} />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Objective data gathered by AI. Use it to inform the evaluation you give — AI does not draft
              feedback.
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
            AI gathers facts only — you write the evaluation.
          </Typography>
        </Box>
      )}
    </SectionCard>
  );
}

export default FeedbackEditor;
