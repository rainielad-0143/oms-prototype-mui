"use client";

import { useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { CheckList } from "@/app/components/ui/check-list";
import { SectionCard } from "@/app/components/ui/section-card";
import { AI } from "@/lib/data/ai";
import { buildInsights } from "@/lib/data/feedback-insights";
import { employeesAssignedTo } from "@/lib/data/selectors";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import { EmptyStateText } from "@/lib/theme/components";
import type { Role } from "@/lib/types";

export type AiInsightsCardProps = {
  role: Role;
};

// Cap the "Supporting data" column so a leader with a large team doesn't
// flood the card — the fuller picture lives on Feedback's per-member view.
const MAX_SUPPORTING_ITEMS = 8;

/**
 * On-demand, data-only "AI Insights" — replaces the old always-visible
 * "AI Suggested Feedback" / "Your Strengths & Focus Areas" card. Nothing is
 * shown until the user clicks Generate; the assistant surfaces flagged
 * observations and supporting objective data only — it never authors or
 * suggests feedback. Port of prototype `aiInsightsBody` / `gen-ai-insights`
 * (views-ai.js:44-53,77-88).
 *
 * "Supporting data" reuses the Feedback page's `buildInsights` (same builder
 * `FeedbackEditor` uses) instead of duplicating an objective-fact reader —
 * scoped to the current user's own objectives (employee) or their assigned
 * team's (leader), matching the role scoping the rest of the assistant uses.
 */
export function AiInsightsCard({ role }: AiInsightsCardProps) {
  const [insightsShown, setInsightsShown] = useState(false);
  const currentUser = useCurrentUser();
  const { objectives, period } = useObjectivesSession();

  const observations = [
    ...AI.feedback.strengths.map((text) => ({ text, done: true })),
    ...AI.feedback.improvements.map((text) => ({ text, done: false })),
  ];

  const supportingData =
    role === "leader"
      ? employeesAssignedTo(currentUser.name).flatMap((member) =>
          buildInsights(objectives, member.name, period).map((fact) => `${member.name}: ${fact}`),
        )
      : buildInsights(objectives, currentUser.name, period);

  const supportingItems = supportingData
    .slice(0, MAX_SUPPORTING_ITEMS)
    .map((text) => ({ text, done: true }));

  return (
    <SectionCard
      title="✦ AI Insights"
      action={
        <Button size="small" variant="outlined" onClick={() => setInsightsShown(true)}>
          {insightsShown ? "↻ Regenerate" : "✦ Generate AI Insights"}
        </Button>
      }
    >
      {insightsShown ? (
        <>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography
                variant="interSemiBoldUpper"
                color="text.secondary"
                sx={{ letterSpacing: "0.04em" }}
              >
                Data-flagged observations
              </Typography>
              <CheckList items={observations} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography
                variant="interSemiBoldUpper"
                color="text.secondary"
                sx={{ letterSpacing: "0.04em" }}
              >
                Supporting data
              </Typography>
              {supportingItems.length > 0 ? (
                <CheckList items={supportingItems} />
              ) : (
                <EmptyStateText sx={{ py: 2 }}>No objective data available yet.</EmptyStateText>
              )}
            </Grid>
          </Grid>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            AI gathers objective data and observations only — it does not write or suggest feedback. You
            draw the conclusions.
          </Typography>
        </>
      ) : (
        <Box sx={{ py: 2.75, px: 2.75, textAlign: "center" }}>
          <Typography color="text.secondary">
            Click <strong>Generate AI Insights</strong> to gather objective data and observations.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            AI gathers facts only — it does not write feedback.
          </Typography>
        </Box>
      )}
    </SectionCard>
  );
}

export default AiInsightsCard;
