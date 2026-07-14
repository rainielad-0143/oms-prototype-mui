"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { Employee } from "@/lib/types";

const DEFAULT_DUE = "2026-07-25";

export type RequestReviewInput = {
  subject: string;
  reviewer: string;
  due: string;
  anonymous: boolean;
};

export type RequestReviewDialogProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: RequestReviewInput) => void;
  /** Active employees, selectable as subject/reviewer. */
  employees: Employee[];
  currentUserName: string;
  showToast: (message: string) => void;
};

/**
 * "+ Request peer review" — ask someone to review a teammate.
 * Port of prototype `openPeerRequest`.
 */
export function RequestReviewDialog({
  open,
  onClose,
  onSubmit,
  employees,
  currentUserName,
  showToast,
}: RequestReviewDialogProps) {
  // Subject excludes the requester (can't request a review of yourself);
  // reviewer has no such exclusion — the requester may pick themselves.
  const subjectOptions = employees.filter((e) => e.name !== currentUserName);
  const defaultSubject = subjectOptions[0]?.name ?? "";
  const defaultReviewer = employees[0]?.name ?? "";

  const [subject, setSubject] = useState(defaultSubject);
  const [reviewer, setReviewer] = useState(defaultReviewer);
  const [due, setDue] = useState(DEFAULT_DUE);
  const [anonymous, setAnonymous] = useState(false);

  const reset = () => {
    setSubject(defaultSubject);
    setReviewer(defaultReviewer);
    setDue(DEFAULT_DUE);
    setAnonymous(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = () => {
    if (subject === reviewer) {
      showToast("Reviewer and subject must be different people.");
      return;
    }
    onSubmit({ subject, reviewer, due: due || "—", anonymous });
    reset();
    onClose();
    showToast(`Peer review requested: ${reviewer} → ${subject}.`);
  };

  return (
    <AppDialog
      open={open}
      onClose={handleClose}
      title="Request a peer review"
      actions={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Send request
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              label="Subject (who is reviewed)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              fullWidth
            >
              {subjectOptions.map((e) => (
                <MenuItem key={e.id} value={e.name}>
                  {e.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              label="Reviewer (who writes it)"
              value={reviewer}
              onChange={(e) => setReviewer(e.target.value)}
              fullWidth
            >
              {employees.map((e) => (
                <MenuItem key={e.id} value={e.name}>
                  {e.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <TextField
          label="Due date"
          type="date"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />
        <FormControlLabel
          control={<Checkbox checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} />}
          label="Anonymous — hide the reviewer from the subject"
        />
      </Stack>
    </AppDialog>
  );
}

export default RequestReviewDialog;
