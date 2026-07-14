import type { Department, DistributionBand, Kpi, KpiTrend, TrendPoint } from "@/lib/types";

// HR / analytics aggregates.
export const DEPARTMENTS: Department[] = [
  { name: "Engineering", score: 84, headcount: 22, completion: 78 },
  { name: "Design", score: 86, headcount: 6, completion: 82 },
  { name: "Quality", score: 80, headcount: 5, completion: 74 },
  { name: "People", score: 89, headcount: 4, completion: 91 },
];

// Employee performance trend (last 6 months, %).
const TREND_6M_VALUES = [72, 76, 74, 80, 83, 88];
const TREND_LABELS = ["Feb", "Mar", "Apr", "May", "Jun", "Jul"];

export const TREND_6M: TrendPoint[] = TREND_6M_VALUES.map((value, i) => ({
  label: TREND_LABELS[i],
  value,
}));

// Performance distribution buckets (manager view).
export const DISTRIBUTION: DistributionBand[] = [
  { band: "Exceeds", count: 3 },
  { band: "Meets", count: 12 },
  { band: "Below", count: 4 },
  { band: "At Risk", count: 2 },
];

// KPIs for the Analytics page. scope: employee (personal) | team (leader view).
export const KPIS: Kpi[] = [
  { id: 1, scope: "employee", name: "Objective Achievement", definition: "Avg achieved % across your objectives this half-year.", value: 78, unit: "%", target: 80, direction: "higher" },
  { id: 2, scope: "employee", name: "On-time Delivery", definition: "Share of tasks completed on or before their due date.", value: 88, unit: "%", target: 90, direction: "higher" },
  { id: 3, scope: "employee", name: "Peer Rating", definition: "Average rating from peer feedback.", value: 4.4, unit: "/5", target: 4.5, direction: "higher" },
  { id: 4, scope: "employee", name: "Rework Rate", definition: "Share of work sent back for fixes (lower is better).", value: 6, unit: "%", target: 5, direction: "lower" },
  { id: 5, scope: "team", name: "Team Objective Completion", definition: "Avg objective achievement across the team.", value: 78, unit: "%", target: 85, direction: "higher" },
  { id: 6, scope: "team", name: "On-time Delivery", definition: "Team-wide share of work delivered on schedule.", value: 88, unit: "%", target: 90, direction: "higher" },
  { id: 7, scope: "team", name: "Escaped Defects", definition: "Regressions reaching production per month (lower is better).", value: 5, unit: "", target: 3, direction: "lower" },
  { id: 8, scope: "team", name: "Avg Peer Rating", definition: "Average peer rating across the team.", value: 4.3, unit: "/5", target: 4.2, direction: "higher" },
];

export const KPI_TRENDS: KpiTrend[] = [
  { label: "Objective completion", value: "78%", delta: "+6%", up: true },
  { label: "Avg peer rating", value: "4.3", delta: "+0.2", up: true },
  { label: "Feedback on time", value: "91%", delta: "+3%", up: true },
  { label: "Low-performance flags", value: "6", delta: "-2", up: true },
];
