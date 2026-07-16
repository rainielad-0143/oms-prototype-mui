"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import {
  ObjectiveFormFields,
  EMPTY_OBJECTIVE_FORM_VALUE,
  type ObjectiveFormValue,
} from "./objective-form-fields";
import { periodEnd } from "@/lib/data/objective-status";

/** `ObjectiveFormValue` plus the target-date input, which isn't part of the shared `ObjForm` fields. */
export type CreateObjectiveInput = ObjectiveFormValue & { targetDate?: string };

export type CreateObjectiveDialogProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (input: CreateObjectiveInput) => void;
  /** Current half-year period — shown in the usage hint and used as the target-date fallback label. */
  period: string;
  /** How many personal objectives the owner already has this period (for the usage hint). */
  usedCount: number;
  /** Cap on personal objectives per half-year (pass `LIMITS.personal`). */
  limit: number;
};

/**
 * "Add Personal Objective" — shared `ObjectiveFormFields` (Title/Description/
 * Weight/Focus Area/Needs proof) plus a Target date input and a "X of N used"
 * hint; category is always `personal` (org objectives are assigned by a
 * manager from Feedback) and the period is always the current half-year. Cap
 * enforcement (max 5) is the caller's responsibility (disables the button
 * that opens this dialog). Port of prototype `openCreatePersonal`.
 */
export function CreateObjectiveDialog({
  open,
  onClose,
  onCreate,
  period,
  usedCount,
  limit,
}: CreateObjectiveDialogProps) {
  const [value, setValue] = useState<ObjectiveFormValue>(EMPTY_OBJECTIVE_FORM_VALUE);
  const [targetDate, setTargetDate] = useState("");

  const handleClose = () => {
    setValue(EMPTY_OBJECTIVE_FORM_VALUE);
    setTargetDate("");
    onClose();
  };

  const handleCreate = () => {
    if (!value.title.trim()) return;
    onCreate({
      ...value,
      title: value.title.trim(),
      description: value.description.trim(),
      targetDate: targetDate || undefined,
    });
    handleClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={handleClose}
      title="Add Personal Objective"
      actions={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate} disabled={!value.title.trim()}>
            Add Objective
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <ObjectiveFormFields value={value} onChange={setValue} />
        <TextField
          label="Target date"
          helperText={`Defaults to the half-year end (${periodEnd(period)})`}
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ maxWidth: 220 }}
        />
        <Typography variant="body2" color="text.secondary">
          {usedCount} of {limit} personal objectives used for {period}.
        </Typography>
      </Stack>
    </AppDialog>
  );
}

export default CreateObjectiveDialog;
