import type { Employee } from "@/lib/types";

// Team roster reused across every module.
export const EMPLOYEES: Employee[] = [
  { id: 1, name: "Abdul Palala", initials: "AP", role: "Software Engineer", dept: "Engineering", score: 88, trend: "up", status: "on-track" },
  { id: 2, name: "Maria Santos", initials: "MS", role: "Senior Engineer", dept: "Engineering", score: 92, trend: "up", status: "on-track" },
  { id: 3, name: "John Cruz", initials: "JC", role: "Software Engineer", dept: "Engineering", score: 64, trend: "down", status: "at-risk" },
  { id: 4, name: "Lisa Tan", initials: "LT", role: "QA Engineer", dept: "Quality", score: 79, trend: "up", status: "on-track" },
  { id: 5, name: "Kevin Reyes", initials: "KR", role: "Software Engineer", dept: "Engineering", score: 71, trend: "flat", status: "on-track" },
  { id: 6, name: "Grace Lim", initials: "GL", role: "Product Designer", dept: "Design", score: 85, trend: "up", status: "on-track" },
  { id: 7, name: "Rainiel Dejito", initials: "RD", role: "HR Partner", dept: "People", score: 90, trend: "flat", status: "on-track" },
  { id: 8, name: "Andre Uy", initials: "AU", role: "Eng. Manager", dept: "Engineering", score: 87, trend: "up", status: "on-track" },
];
