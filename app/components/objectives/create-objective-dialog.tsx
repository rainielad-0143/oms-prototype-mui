"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { AppDialog } from "@/app/components/ui/app-dialog";

export type CreateObjectiveDialogProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (input: { title: string; description: string }) => void;
};

/**
 * "Add Personal Objective" — title + description only; category is always
 * `personal` (org objectives are assigned by a manager from Feedback) and
 * the period is always the current half-year. Cap enforcement (max 5) is
 * the caller's responsibility (disables the button that opens this dialog).
 * Port of prototype `openCreatePersonal`.
 */
export function CreateObjectiveDialog({ open, onClose, onCreate }: CreateObjectiveDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleClose = () => {
    setTitle("");
    setDescription("");
    onClose();
  };

  const handleCreate = () => {
    if (!title.trim()) return;
    onCreate({ title: title.trim(), description: description.trim() });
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
          <Button variant="contained" onClick={handleCreate} disabled={!title.trim()}>
            Add Objective
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <TextField
          label="Title"
          placeholder="e.g. Improve Code Quality"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
        />
        <TextField
          label="Description"
          placeholder="What are you aiming to achieve?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          minRows={3}
          fullWidth
        />
      </Stack>
    </AppDialog>
  );
}

export default CreateObjectiveDialog;
