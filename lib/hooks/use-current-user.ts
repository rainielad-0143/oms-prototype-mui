"use client";

import { useRole } from "@/app/providers/role-provider";
import { CURRENT_USER } from "@/lib/data/current-user";
import type { CurrentUser } from "@/lib/types";

/** Derives the fake logged-in user for the current role (topbar chip). */
export function useCurrentUser(): CurrentUser {
  const { role } = useRole();
  return CURRENT_USER[role];
}
