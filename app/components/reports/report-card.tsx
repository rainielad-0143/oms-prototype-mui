"use client";

import { Button, Stack, Typography } from "@mui/material";
import { SectionCard } from "@/app/components/ui/section-card";
import { EXPORT_FORMATS, type ReportDefinition, type ReportFormat } from "@/lib/data/reports";

export type ReportCardProps = {
  report: ReportDefinition;
  onGenerate: (name: string) => void;
  onExport: (name: string, format: ReportFormat) => void;
};

/** One report row: generate-draft + export actions. Port of prototype `reportCard(r)` in views-reports.js. */
export function ReportCard({ report, onGenerate, onExport }: ReportCardProps) {
  return (
    <SectionCard title={report.name}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
        {report.desc}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap", rowGap: 1 }}>
        <Button variant="contained" size="small" onClick={() => onGenerate(report.name)}>
          ✦ Generate draft
        </Button>
        <Typography variant="body2" color="text.secondary">
          Export:
        </Typography>
        {EXPORT_FORMATS.map((fmt) => (
          <Button key={fmt} variant="outlined" size="small" onClick={() => onExport(report.name, fmt)}>
            {fmt}
          </Button>
        ))}
      </Stack>
    </SectionCard>
  );
}

export default ReportCard;
