"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { AppDialog } from "@/app/components/ui/app-dialog";

export type CreateOrgObjectiveDialogProps = {
  open: boolean;
  subjectName: string;
  onClose: () => void;
  onCreate: (input: { title: string; description: string }) => void;
};

/**
 * "+ Organization Objective" — a manager assigns a new org objective to the
 * selected team member. Cap enforcement (max 3) is the caller's
 * responsibility (disables the button that opens this dialog). Port of
 * prototype `openCreateOrg`.
 */
export function CreateOrgObjectiveDialog({
  open,
  subjectName,
  onClose,
  onCreate,
}: CreateOrgObjectiveDialogProps) {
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
      title={`Add Organization Objective for ${subjectName}`}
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
          placeholder="e.g. Improve Delivery Reliability"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
        />
        <TextField
          label="Description"
          placeholder="What should they achieve this half-year?"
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

export default CreateOrgObjectiveDialog;
