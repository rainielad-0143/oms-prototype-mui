"use client";

import { Button, Paper, Typography } from "@mui/material";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { AI } from "@/lib/data/ai";

export type ReportDialogProps = {
  /** Report name to display, or `null` to keep the dialog closed. */
  reportName: string | null;
  onClose: () => void;
};

/**
 * Mocked report-generation preview. Port of prototype `[data-report]` modal
 * in views-ai.js — always shows the same generated-draft narrative
 * (`AI.summary`) regardless of which report button was clicked, since report
 * generation itself is mocked in this prototype.
 */
export function ReportDialog({ reportName, onClose }: ReportDialogProps) {
  return (
    <AppDialog
      open={reportName !== null}
      title={reportName ?? ""}
      onClose={onClose}
      actions={
        <>
          <Button onClick={onClose}>Close</Button>
          <Button variant="contained" onClick={onClose}>
            Export PDF
          </Button>
        </>
      }
    >
      <Paper
        variant="outlined"
        sx={{
          p: 2.25,
          borderColor: "divider",
          boxShadow: "none",
          background: (theme) =>
            `linear-gradient(180deg, ${theme.palette.brand.accentSoft}, ${theme.palette.background.paper})`,
        }}
      >
        <Typography variant="interBoldUpper" sx={{ color: "primary.main" }}>
          ✦ Generated draft
        </Typography>
        <Typography sx={{ mt: 1 }}>{AI.summary}</Typography>
      </Paper>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        Prototype: report generation is mocked. The full product exports PDF / Excel / CSV.
      </Typography>
    </AppDialog>
  );
}

export default ReportDialog;
