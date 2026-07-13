"use client";

import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { EMPLOYEES } from "@/lib/data/employees";

const PERIODS = ["Q3 2026", "Q4 2026", "Annual 2026"];

export type CreateObjectiveDialogProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Create Objective form. Port of prototype `openCreateModal`. Non-persisting
 * mock (matches prototype behavior) — both Cancel and Create simply close
 * the dialog without saving anything.
 */
export function CreateObjectiveDialog({ open, onClose }: CreateObjectiveDialogProps) {
  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title="Create Objective"
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={onClose}>
            Create Objective
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <TextField label="Title" placeholder="e.g. Improve Code Quality" fullWidth />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Weight (%)"
              type="number"
              defaultValue={20}
              slotProps={{ htmlInput: { min: 0, max: 100 } }}
              fullWidth
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              label="Target Date"
              type="date"
              defaultValue="2026-09-30"
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField select label="Period" defaultValue={PERIODS[0]} fullWidth>
              {PERIODS.map((period) => (
                <MenuItem key={period} value={period}>
                  {period}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        <TextField select label="Assign To" defaultValue={EMPLOYEES[0]?.name ?? ""} fullWidth>
          {EMPLOYEES.map((employee) => (
            <MenuItem key={employee.id} value={employee.name}>
              {employee.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Success Criteria (one per line)"
          placeholder={"Less than 3 production bugs\nPR approval rate > 95%"}
          multiline
          minRows={3}
          fullWidth
        />
      </Stack>
    </AppDialog>
  );
}

export default CreateObjectiveDialog;
