import type { CurrentUser, Role } from "@/lib/types";

// The fake logged-in user per role (drives the top-bar chip + perspective).
export const CURRENT_USER: Record<Role, CurrentUser> = {
  employee: { name: "Abdul Palala", initials: "AP", title: "Software Engineer" },
  leader: { name: "Andre Uy", initials: "AU", title: "Engineering Leader" },
};
