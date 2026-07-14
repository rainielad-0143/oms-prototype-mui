"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { Employee, OrgDepartment } from "@/lib/types";

export type DepartmentDialogInput = {
  name: string;
  description: string;
  lead: string;
  active: boolean;
};

export type DepartmentDialogProps = {
  open: boolean;
  /** Existing department to edit, or null when creating a new one. */
  department: OrgDepartment | null;
  users: Employee[];
  onClose: () => void;
  onSave: (input: DepartmentDialogInput) => void;
};

/**
 * Create/edit an organizational department. Port of prototype `openDept`.
 * The parent must render this with a `key` that changes on every open (e.g.
 * `key={department?.id ?? \`new-${seq}\`}`) so the form re-seeds fresh state
 * per open, instead of syncing local state from props via an effect.
 */
export function DepartmentDialog({ open, department, users, onClose, onSave }: DepartmentDialogProps) {
  const [name, setName] = useState(department?.name ?? "");
  const [description, setDescription] = useState(department?.description ?? "");
  const [lead, setLead] = useState(department?.lead ?? users[0]?.name ?? "");
  const [active, setActive] = useState(department?.active ?? true);
  const [error, setError] = useState("");

  const handleSave = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Department needs a name.");
      return;
    }
    onSave({ name: trimmedName, description: description.trim(), lead, active });
    onClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={department ? "Edit Department" : "New Department"}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {department ? "Save" : "Create"}
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <TextField
          label="Name"
          placeholder="e.g. Engineering"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={Boolean(error)}
          helperText={error}
          fullWidth
        />
        <TextField
          label="Description"
          placeholder="What this department does…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          minRows={2}
          fullWidth
        />
        <TextField select label="Lead" value={lead} onChange={(e) => setLead(e.target.value)} fullWidth>
          {users.map((u) => (
            <MenuItem key={u.id} value={u.name}>
              {u.name}
            </MenuItem>
          ))}
        </TextField>
        {department && (
          <FormControlLabel
            control={<Checkbox checked={active} onChange={(e) => setActive(e.target.checked)} />}
            label="Active"
          />
        )}
      </Stack>
    </AppDialog>
  );
}

export default DepartmentDialog;
