"use client";

import { useState } from "react";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useToast } from "@/app/components/ui/app-dialog";
import { ReportCard } from "@/app/components/reports/report-card";
import { ReportDraftDialog } from "@/app/components/reports/report-draft-dialog";
import { useRole } from "@/app/providers/role-provider";
import { PERIOD, REPORT_SETS } from "@/lib/data";
import type { ReportFormat } from "@/lib/data/reports";
import { PageStack, SectionHeading } from "@/lib/theme/components";

/**
 * Reports & Export — role-scoped report catalog with mocked generate/export
 * actions. Port of prototype `Views.reports(role)` in views-reports.js.
 * Available to every role (not leader-gated).
 */
export default function ReportsPage() {
  const { role } = useRole();
  const { showToast, toastElement } = useToast();
  const [draftReport, setDraftReport] = useState<string | null>(null);

  const reports = REPORT_SETS[role] ?? REPORT_SETS.employee;
  const scope = role === "leader" ? "team & personal" : "your own";

  const handleExport = (name: string, format: ReportFormat) => {
    showToast(`Exported "${name}" as ${format} (prototype).`);
  };

  return (
    <PageStack spacing={2}>
      <Stack spacing={0.25}>
        <SectionHeading>Reports &amp; Export</SectionHeading>
        <Typography variant="body2" color="text.secondary">
          Generate and export {scope} reports · {PERIOD}
        </Typography>
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
        Prototype: report generation and export are simulated. The full product renders real PDF / Excel / CSV files.
      </Typography>

      <Grid container spacing={2}>
        {reports.map((report) => (
          <Grid key={report.name} size={{ xs: 12, md: 6 }}>
            <ReportCard report={report} onGenerate={setDraftReport} onExport={handleExport} />
          </Grid>
        ))}
      </Grid>

      <ReportDraftDialog reportName={draftReport} onClose={() => setDraftReport(null)} onExport={handleExport} />
      {toastElement}
    </PageStack>
  );
}
