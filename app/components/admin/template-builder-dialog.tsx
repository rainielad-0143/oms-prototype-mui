"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { AppDialog } from "@/app/components/ui/app-dialog";
import {
  EMPTY_OBJECTIVE_FORM_VALUE,
  ObjectiveFormFields,
  type ObjectiveFormValue,
} from "@/app/components/objectives/objective-form-fields";
import type { TemplateItem } from "@/lib/types";

export type TemplateBuilderInput = {
  name: string;
  description: string;
  items: TemplateItem[];
};

export type TemplateBuilderDialogProps = {
  open: boolean;
  onClose: () => void;
  onSave: (input: TemplateBuilderInput) => void;
};

/**
 * Build a new Organization-only objective template from a live, in-dialog
 * list of objectives — each added via the shared `ObjForm` field set (title,
 * description, weight, focus areas, requires-proof), same as creating an
 * objective. Port of prototype `openTemplateBuilder`.
 */
export function TemplateBuilderDialog({ open, onClose, onSave }: TemplateBuilderDialogProps) {
  const [name, setName] = useState("");
  const [items, setItems] = useState<TemplateItem[]>([]);
  const [itemValue, setItemValue] = useState<ObjectiveFormValue>(EMPTY_OBJECTIVE_FORM_VALUE);

  const [itemError, setItemError] = useState("");
  const [saveError, setSaveError] = useState("");

  const reset = () => {
    setName("");
    setItems([]);
    setItemValue(EMPTY_OBJECTIVE_FORM_VALUE);
    setItemError("");
    setSaveError("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleAddItem = () => {
    const title = itemValue.title.trim();
    if (!title) {
      setItemError("Give the objective a title before adding.");
      return;
    }
    setItems((prev) => [
      ...prev,
      {
        title,
        description: itemValue.description.trim(),
        weight: itemValue.weight,
        focusAreas: itemValue.focusAreas,
        requiresProof: itemValue.requiresProof,
      },
    ]);
    setItemValue(EMPTY_OBJECTIVE_FORM_VALUE);
    setItemError("");
  };

  const handleRemoveItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setSaveError("Give the template a name.");
      return;
    }
    if (!items.length) {
      setSaveError("Add at least one objective to the template.");
      return;
    }
    onSave({
      name: trimmedName,
      description: `${items.length} objective${items.length === 1 ? "" : "s"}`,
      items,
    });
    reset();
    onClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={handleClose}
      title="New Objective Template"
      actions={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save template
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <TextField
          label="Template name"
          placeholder="e.g. Q Engineering Baseline"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />

        <Paper variant="outlined" sx={{ p: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
            Add objective <Typography component="span" variant="caption" color="text.secondary">· same fields as creating an objective · Organization-only</Typography>
          </Typography>
          <ObjectiveFormFields value={itemValue} onChange={setItemValue} />
          {itemError && (
            <Typography variant="body2" color="error" sx={{ mt: 1 }}>
              {itemError}
            </Typography>
          )}
          <Button size="small" onClick={handleAddItem} sx={{ mt: 1 }}>
            + Add objective
          </Button>
        </Paper>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Objectives in this template ({items.length})
          </Typography>
          {items.length ? (
            <List dense disablePadding>
              {items.map((item, index) => (
                <ListItem
                  key={`${item.title}-${index}`}
                  disableGutters
                  sx={{ alignItems: "flex-start", py: 0.5 }}
                  secondaryAction={
                    <IconButton size="small" edge="end" onClick={() => handleRemoveItem(index)} aria-label="Remove">
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  }
                >
                  <Stack spacing={0.25} sx={{ pr: 4 }}>
                    <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
                    {item.description && (
                      <Typography variant="caption" color="text.secondary">
                        {item.description}
                      </Typography>
                    )}
                  </Stack>
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No objectives added yet.
            </Typography>
          )}
        </Box>
        {saveError && (
          <Typography variant="body2" color="error">
            {saveError}
          </Typography>
        )}
      </Stack>
    </AppDialog>
  );
}

export default TemplateBuilderDialog;
