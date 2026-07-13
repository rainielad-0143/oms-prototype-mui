import type { Department, DistributionBand, KpiTrend, TrendPoint } from "@/lib/types";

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

export const KPI_TRENDS: KpiTrend[] = [
  { label: "Objective completion", value: "78%", delta: "+6%", up: true },
  { label: "Avg peer rating", value: "4.3", delta: "+0.2", up: true },
  { label: "Feedback on time", value: "91%", delta: "+3%", up: true },
  { label: "Low-performance flags", value: "6", delta: "-2", up: true },
];
