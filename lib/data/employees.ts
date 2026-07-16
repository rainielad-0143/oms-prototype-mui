import type { Employee } from "@/lib/types";

// Team roster reused across every module. email/manager/obsRole/evaluators are
// copied verbatim from prototype/admin-oms/mock-data.js EMPLOYEES (Central-DB-
// owned identity fields + OBS-managed access role + evaluator assignment,
// consumed by Admin/OMS Users tab).
export const EMPLOYEES: Employee[] = [
  { id: 1, name: "Abdul Palala", initials: "AP", role: "Software Engineer", dept: "Engineering", score: 88, trend: "up", status: "on-track", active: true, email: "abdul.palala@company.com", manager: "Andre Uy", obsRole: "employee", evaluators: ["Andre Uy", "Rainiel Dejito"] },
  { id: 2, name: "Maria Santos", initials: "MS", role: "Senior Engineer", dept: "Engineering", score: 92, trend: "up", status: "on-track", active: true, email: "maria.santos@company.com", manager: "Andre Uy", obsRole: "employee", evaluators: ["Andre Uy"] },
  { id: 3, name: "John Cruz", initials: "JC", role: "Software Engineer", dept: "Engineering", score: 64, trend: "down", status: "at-risk", active: true, email: "john.cruz@company.com", manager: "Andre Uy", obsRole: "employee", evaluators: ["Andre Uy"] },
  { id: 4, name: "Lisa Tan", initials: "LT", role: "QA Engineer", dept: "QA", score: 79, trend: "up", status: "on-track", active: true, email: "lisa.tan@company.com", manager: "Andre Uy", obsRole: "employee", evaluators: ["Andre Uy"] },
  { id: 5, name: "Kevin Reyes", initials: "KR", role: "Software Engineer", dept: "Engineering", score: 71, trend: "flat", status: "on-track", active: false, email: "kevin.reyes@company.com", manager: "Andre Uy", obsRole: "employee", evaluators: ["Andre Uy"] },
  { id: 6, name: "Grace Lim", initials: "GL", role: "Product Designer", dept: "Engineering", score: 85, trend: "up", status: "on-track", active: true, email: "grace.lim@company.com", manager: "Andre Uy", obsRole: "employee", evaluators: ["Rainiel Dejito"] },
  { id: 7, name: "Rainiel Dejito", initials: "RD", role: "HR Partner", dept: "Admin", score: 90, trend: "flat", status: "on-track", active: true, email: "rainiel.dejito@company.com", manager: "Diana Cruz", obsRole: "leader", evaluators: ["Andre Uy"] },
  { id: 8, name: "Andre Uy", initials: "AU", role: "Eng. Manager", dept: "Engineering", score: 87, trend: "up", status: "on-track", active: true, email: "andre.uy@company.com", manager: "Diana Cruz", obsRole: "leader", evaluators: ["Rainiel Dejito"] },
];
