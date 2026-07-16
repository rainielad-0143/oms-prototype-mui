export type ReportFormat = "PDF" | "Excel" | "CSV";

export type ReportDefinition = {
  name: string;
  desc: string;
};

// Report catalog for the Reports & Export page — leader-only (the route is
// gated in AppShell, so no employee set is needed here).
// Port of prototype `REPORT_SETS.leader` in views-reports.js.
export const LEADER_REPORTS: ReportDefinition[] = [
  {
    name: "Team Performance Summary",
    desc: "Half-year snapshot of team objectives, scores, and KPI attainment.",
  },
  { name: "Quarterly Report", desc: "Objective progress and highlights for the quarter." },
  { name: "Half-Year Report", desc: "Full evaluation-cycle summary across the team." },
  { name: "Manager Assessment Draft", desc: "Draft manager assessment compiled from objective data." },
];

export const EXPORT_FORMATS: ReportFormat[] = ["PDF", "Excel", "CSV"];
