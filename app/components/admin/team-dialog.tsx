"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { Employee, OrgDepartment, Team } from "@/lib/types";

export type TeamDialogInput = {
  name: string;
  department: string;
  lead: string;
  members: string[];
  active: boolean;
};

export type TeamDialogProps = {
  open: boolean;
  /** Existing team to edit, or null when creating a new one. */
  team: Team | null;
  departments: OrgDepartment[];
  employees: Employee[];
  onClose: () => void;
  onSave: (input: TeamDialogInput) => void;
};

/**
 * Create/edit a team — name, department, lead, and member roster. Port of
 * prototype `openTeam`. The parent must render this with a `key` that changes
 * on every open (e.g. `key={team?.id ?? \`new-${seq}\`}`) so the form re-seeds
 * fresh state per open, instead of syncing local state from props via an effect.
 */
export function TeamDialog({ open, team, departments, employees, onClose, onSave }: TeamDialogProps) {
  const activeDepartments = departments.filter((d) => d.active || d.name === team?.department);

  const [name, setName] = useState(team?.name ?? "");
  const [department, setDepartment] = useState(team?.department ?? activeDepartments[0]?.name ?? "");
  const [lead, setLead] = useState(team?.lead ?? employees[0]?.name ?? "");
  const [members, setMembers] = useState<string[]>(team?.members ?? []);
  const [active, setActive] = useState(team?.active ?? true);
  const [error, setError] = useState("");

  const activeEmployees = employees.filter((e) => e.active);

  const toggleMember = (name_: string) => {
    setMembers((prev) => (prev.includes(name_) ? prev.filter((m) => m !== name_) : [...prev, name_]));
  };

  const handleSave = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Team needs a name.");
      return;
    }
    onSave({ name: trimmedName, department, lead, members, active });
    onClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={team ? "Edit Team" : "New Team"}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {team ? "Save" : "Create"}
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Name"
              placeholder="e.g. Platform"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={Boolean(error)}
              helperText={error}
              fullWidth
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              label="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              fullWidth
            >
              {activeDepartments.map((d) => (
                <MenuItem key={d.id} value={d.name}>
                  {d.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <TextField select label="Lead" value={lead} onChange={(e) => setLead(e.target.value)} fullWidth>
          {employees.map((e) => (
            <MenuItem key={e.id} value={e.name}>
              {e.name}
            </MenuItem>
          ))}
        </TextField>
        <Box>
          <Typography variant="body2" sx={{ mb: 0.5 }}>
            Members
          </Typography>
          <Box sx={{ maxHeight: 180, overflow: "auto", border: 1, borderColor: "divider", borderRadius: 1, p: 1 }}>
            {activeEmployees.map((e) => (
              <FormControlLabel
                key={e.id}
                sx={{ display: "flex", py: 0.25 }}
                control={<Checkbox checked={members.includes(e.name)} onChange={() => toggleMember(e.name)} />}
                label={
                  <Typography variant="body2">
                    {e.name} <Typography component="span" variant="caption" color="text.secondary">· {e.dept}</Typography>
                  </Typography>
                }
              />
            ))}
          </Box>
        </Box>
        {team && (
          <FormControlLabel
            control={<Checkbox checked={active} onChange={(e) => setActive(e.target.checked)} />}
            label="Active"
          />
        )}
      </Stack>
    </AppDialog>
  );
}

export default TeamDialog;
