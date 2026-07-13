"use client";

import { useState } from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { AiChat } from "@/app/components/ai/ai-chat";
import { ReportDialog } from "@/app/components/ai/report-dialog";
import { CheckList } from "@/app/components/ui/check-list";
import { SectionCard } from "@/app/components/ui/section-card";
import { AI } from "@/lib/data/ai";
import type { Role } from "@/lib/types";

export type AiAssistantProps = {
  role: Role;
};

/**
 * Role-aware AI Assistant view. Port of prototype `Views.ai(role)` in
 * views-ai.js — employees get a self-scoped assistant, leaders get the full
 * cross-team toolkit (report list, suggestions, canned answers all differ).
 */
export function AiAssistant({ role }: AiAssistantProps) {
  const isLeader = role === "leader";
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const reportList = isLeader ? AI.reports : AI.employeeReports;
  const feedbackTitle = isLeader ? "✦ AI Suggested Feedback" : "✦ Your Strengths & Focus Areas";
  const scopeHint = isLeader ? undefined : "Scoped to your own data";

  const reasonItems = AI.progress.reasons.map((text) => ({ text, done: true }));
  const strengthItems = AI.feedback.strengths.map((text) => ({ text, done: true }));
  const improvementItems = AI.feedback.improvements.map((text) => ({ text, done: false }));

  return (
    <>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack spacing={2.5}>
            <Paper
              variant="outlined"
              sx={{
                p: 2.25,
                borderColor: "divider",
                background: (theme) =>
                  `linear-gradient(180deg, ${theme.palette.brand.accentSoft}, ${theme.palette.background.paper})`,
              }}
            >
              <Typography variant="interBoldUpper" sx={{ color: "primary.main" }}>
                ✦ AI Performance Summary
              </Typography>
              <Typography sx={{ mt: 1 }}>{AI.summary}</Typography>
            </Paper>

            <SectionCard title="✦ AI Objective Progress" hint={AI.progress.objective}>
              <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
                <Box sx={{ textAlign: "center", flexShrink: 0 }}>
                  <Typography variant="interExtraBold" sx={{ color: "primary.main" }}>
                    {AI.progress.estimate}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Estimated
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <CheckList items={reasonItems} />
                </Box>
              </Stack>
            </SectionCard>

            <SectionCard title={feedbackTitle}>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography
                    variant="interSemiBoldUpper"
                    color="text.secondary"
                    sx={{ letterSpacing: "0.04em" }}
                  >
                    Strengths
                  </Typography>
                  <CheckList items={strengthItems} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography
                    variant="interSemiBoldUpper"
                    color="text.secondary"
                    sx={{ letterSpacing: "0.04em" }}
                  >
                    Improvement Areas
                  </Typography>
                  <CheckList items={improvementItems} />
                </Grid>
              </Grid>
            </SectionCard>

            <SectionCard title="✦ AI Report Generation">
              <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
                {reportList.map((name) => (
                  <Button key={name} variant="outlined" size="small" onClick={() => setSelectedReport(name)}>
                    {name}
                  </Button>
                ))}
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard title="✦ AI Chat Assistant" hint={scopeHint}>
            <AiChat role={role} />
          </SectionCard>
        </Grid>
      </Grid>

      <ReportDialog reportName={selectedReport} onClose={() => setSelectedReport(null)} />
    </>
  );
}

export default AiAssistant;
