"use client";

import { useRole } from "@/app/providers/role-provider";
import { EmployeeAnalytics } from "@/app/components/analytics/employee-analytics";
import { LeaderAnalytics } from "@/app/components/analytics/leader-analytics";

/** Role-aware analytics landing page. Port of prototype `Views.analytics(role)`. */
export default function AnalyticsPage() {
  const { role } = useRole();
  return role === "leader" ? <LeaderAnalytics /> : <EmployeeAnalytics />;
}
