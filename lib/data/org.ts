import type { OrgDepartment, Team } from "@/lib/types";

// Organizational departments — managed in Admin/OMS (kept out of Analytics).
// Named `ORG_DEPARTMENTS` to avoid colliding with the analytics `DEPARTMENTS`
// export in lib/data/analytics.ts. Copied from prototype admin-oms/mock-data.js.
export const ORG_DEPARTMENTS: OrgDepartment[] = [
  { id: 1, name: "Admin", description: "People, HR and operations.", lead: "Rainiel Dejito", active: true },
  { id: 2, name: "Engineering", description: "Product engineering squads.", lead: "Andre Uy", active: true },
  { id: 3, name: "QA", description: "Quality assurance and testing.", lead: "Lisa Tan", active: true },
];

// Teams — managed in Admin/OMS. Each maps to a department and holds members.
export const TEAMS: Team[] = [
  { id: 1, name: "Platform", department: "Engineering", lead: "Andre Uy", members: ["Abdul Palala", "Maria Santos"], active: true },
  { id: 2, name: "Web", department: "Engineering", lead: "Andre Uy", members: ["John Cruz", "Kevin Reyes", "Grace Lim"], active: true },
  { id: 3, name: "QA Guild", department: "QA", lead: "Lisa Tan", members: ["Lisa Tan"], active: true },
];
