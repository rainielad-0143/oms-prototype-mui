"use client";

import type { MouseEvent } from "react";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { useRole } from "@/app/providers/role-provider";
import type { Role } from "@/lib/types";

/**
 * Replaces prototype `#role-switch` / `.role-btn`. Styling for the pill
 * group comes from the shared `MuiToggleButtonGroup`/`MuiToggleButton`
 * overrides in lib/theme/component-overrides.ts.
 */
export function RoleToggle() {
  const { role, setRole } = useRole();

  const handleChange = (_event: MouseEvent<HTMLElement>, next: Role | null) => {
    if (next) setRole(next);
  };

  return (
    <ToggleButtonGroup exclusive value={role} onChange={handleChange} size="small" aria-label="Role">
      <ToggleButton value="employee" aria-label="Employee">
        Employee
      </ToggleButton>
      <ToggleButton value="leader" aria-label="Leader">
        Leader
      </ToggleButton>
    </ToggleButtonGroup>
  );
}

export default RoleToggle;
