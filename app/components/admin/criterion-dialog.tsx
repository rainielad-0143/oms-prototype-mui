"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { PeerReviewCriterion } from "@/lib/types";

export type CriterionDialogInput = {
  label: string;
  description: string;
};

export type CriterionDialogProps = {
  open: boolean;
  /** Existing criterion to edit, or null when adding a new one. */
  criterion: PeerReviewCriterion | null;
  onClose: () => void;
  onSave: (input: CriterionDialogInput) => void;
  showToast: (message: string) => void;
};

/**
 * Add/edit a peer-review criterion — name + optional description, rated 1–5
 * stars in the Write review form. Port of prototype `views-admin.js`'s
 * `openCriterion`. The parent must render this with a `key` that changes on
 * every open (e.g. `key={criterion?.id ?? \`new-${seq}\`}`) so the form
 * re-seeds fresh state per open, instead of syncing local state from props
 * via an effect.
 */
export function CriterionDialog({ open, criterion, onClose, onSave, showToast }: CriterionDialogProps) {
  const [label, setLabel] = useState(criterion?.label ?? "");
  const [description, setDescription] = useState(criterion?.description ?? "");

  const handleSave = () => {
    const trimmedLabel = label.trim();
    if (!trimmedLabel) {
      showToast("Give the criterion a name.");
      return;
    }
    onSave({ label: trimmedLabel, description: description.trim() });
    onClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={criterion ? "Edit criterion" : "New criterion"}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {criterion ? "Save" : "Add"}
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <TextField
          label="Criterion name"
          placeholder="e.g. Communication"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          fullWidth
        />
        <TextField
          label="Description"
          placeholder="e.g. Shares information clearly and keeps others informed."
          helperText="shown to reviewers to guide their rating"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          minRows={2}
          fullWidth
        />
        <Typography variant="body2" color="text.secondary">
          Reviewers rate this from 1 to 5 stars.
        </Typography>
      </Stack>
    </AppDialog>
  );
}

export default CriterionDialog;
