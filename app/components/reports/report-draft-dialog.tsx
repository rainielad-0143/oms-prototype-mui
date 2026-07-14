"use client";

import { Button, Paper, Typography } from "@mui/material";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { AI } from "@/lib/data/ai";
import { EXPORT_FORMATS, type ReportFormat } from "@/lib/data/reports";

export type ReportDraftDialogProps = {
  /** Report name to preview, or `null` to keep the dialog closed. */
  reportName: string | null;
  onClose: () => void;
  onExport: (name: string, format: ReportFormat) => void;
};

/**
 * Mocked report-draft preview. Port of prototype `openReportDraft(name)` in
 * views-reports.js — content is always `DB.AI.summary` regardless of which
 * report was picked, since generation itself is mocked. The narrative box
 * mirrors the `.ai-narrative` styling used on the AI Assistant page
 * (app/components/ai/report-dialog.tsx) via the same theme tokens.
 */
export function ReportDraftDialog({ reportName, onClose, onExport }: ReportDraftDialogProps) {
  const handleExport = (format: ReportFormat) => {
    if (!reportName) return;
    onClose();
    onExport(reportName, format);
  };

  return (
    <AppDialog
      open={reportName !== null}
      title={reportName ?? ""}
      onClose={onClose}
      actions={
        <>
          <Button onClick={onClose}>Close</Button>
          {EXPORT_FORMATS.map((fmt) => (
            <Button key={fmt} variant={fmt === "PDF" ? "contained" : "outlined"} onClick={() => handleExport(fmt)}>
              Export {fmt}
            </Button>
          ))}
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
        Prototype: content is mocked. Export renders PDF / Excel / CSV in the full product.
      </Typography>
    </AppDialog>
  );
}

export default ReportDraftDialog;
