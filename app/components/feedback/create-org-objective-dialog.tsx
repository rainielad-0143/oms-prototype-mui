"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import { AppDialog } from "@/app/components/ui/app-dialog";
import {
  ObjectiveFormFields,
  EMPTY_OBJECTIVE_FORM_VALUE,
  type ObjectiveFormValue,
} from "@/app/components/objectives/objective-form-fields";

export type CreateOrgObjectiveDialogProps = {
  open: boolean;
  subjectName: string;
  onClose: () => void;
  onCreate: (input: ObjectiveFormValue) => void;
};

/**
 * "+ Organization Objective" — a manager assigns a new org objective to the
 * selected team member, using the shared `ObjectiveFormFields` (Title/
 * Description/Weight/Focus Area/Needs proof). Cap enforcement (max 3) is the
 * caller's responsibility (disables the button that opens this dialog).
 * Port of prototype `openCreateOrg`.
 */
export function CreateOrgObjectiveDialog({
  open,
  subjectName,
  onClose,
  onCreate,
}: CreateOrgObjectiveDialogProps) {
  const [value, setValue] = useState<ObjectiveFormValue>(EMPTY_OBJECTIVE_FORM_VALUE);

  const handleClose = () => {
    setValue(EMPTY_OBJECTIVE_FORM_VALUE);
    onClose();
  };

  const handleCreate = () => {
    if (!value.title.trim()) return;
    onCreate({ ...value, title: value.title.trim(), description: value.description.trim() });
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
          <Button variant="contained" onClick={handleCreate} disabled={!value.title.trim()}>
            Add Objective
          </Button>
        </>
      }
    >
      <ObjectiveFormFields value={value} onChange={setValue} />
    </AppDialog>
  );
}

export default CreateOrgObjectiveDialog;
