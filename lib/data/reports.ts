import type { Role } from "@/lib/types";

export type ReportFormat = "PDF" | "Excel" | "CSV";

export type ReportDefinition = {
  name: string;
  desc: string;
};

// Role-scoped report catalog for the Reports & Export page.
// Port of prototype `REPORT_SETS` in views-reports.js.
export const REPORT_SETS: Record<Role, ReportDefinition[]> = {
  leader: [
    {
      name: "Team Performance Summary",
      desc: "Half-year snapshot of team objectives, scores, and KPI attainment.",
    },
    { name: "Quarterly Report", desc: "Objective progress and highlights for the quarter." },
    { name: "Half-Year Report", desc: "Full evaluation-cycle summary across the team." },
    { name: "Manager Assessment Draft", desc: "Draft manager assessment compiled from objective data." },
  ],
  employee: [
    {
      name: "My Half-Year Report",
      desc: "Your objectives, achievement, and KPI attainment this half-year.",
    },
    { name: "My Objective Progress", desc: "Per-objective progress with supporting evidence." },
    { name: "Self-Assessment Draft", desc: "Draft self-assessment compiled from your objective data." },
  ],
};

export const EXPORT_FORMATS: ReportFormat[] = ["PDF", "Excel", "CSV"];
