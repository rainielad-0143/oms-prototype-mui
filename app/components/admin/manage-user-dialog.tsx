"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { Employee, OrgDepartment } from "@/lib/types";

export type ManageUserInput = {
  obsRole: "employee" | "leader";
  dept: string;
  active: boolean;
};

export type ManageUserDialogProps = {
  user: Employee | null;
  departments: OrgDepartment[];
  onClose: () => void;
  onSave: (id: number, input: ManageUserInput) => void;
};

/**
 * Manage a user's OBS-side access — role, department, active status.
 * Identity (name/email/manager) is Central-DB-owned and read-only here.
 * Port of prototype `openManageUser`. The parent must render this with
 * `key={user?.id ?? "closed"}` so the form re-seeds fresh state per user
 * (avoids syncing local state from a prop via an effect).
 */
export function ManageUserDialog({ user, departments, onClose, onSave }: ManageUserDialogProps) {
  const [obsRole, setObsRole] = useState<"employee" | "leader">(user?.obsRole === "leader" ? "leader" : "employee");
  const [dept, setDept] = useState(user?.dept ?? "");
  const [active, setActive] = useState(user?.active ?? true);

  const activeDepartments = departments.filter((d) => d.active || d.name === dept);

  const handleSave = () => {
    if (!user) return;
    onSave(user.id, { obsRole, dept, active });
    onClose();
  };

  return (
    <AppDialog
      open={user !== null}
      onClose={onClose}
      title={user?.name ?? ""}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </>
      }
    >
      {user && (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
            {user.email} · reports to {user.manager || "—"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Identity synced from Central DB (read-only). Edit OBS access below.
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                label="OBS Role"
                value={obsRole}
                onChange={(e) => setObsRole(e.target.value as "employee" | "leader")}
                fullWidth
              >
                <MenuItem value="employee">Employee</MenuItem>
                <MenuItem value="leader">Leader</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField select label="Department" value={dept} onChange={(e) => setDept(e.target.value)} fullWidth>
                {activeDepartments.map((d) => (
                  <MenuItem key={d.id} value={d.name}>
                    {d.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
          <FormControlLabel
            control={<Checkbox checked={active} onChange={(e) => setActive(e.target.checked)} />}
            label="Active in OBS"
          />
        </Stack>
      )}
    </AppDialog>
  );
}

export default ManageUserDialog;
