"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { Tag } from "@/app/components/ui/tag";
import type { ObjectiveCategory, TemplateCadence, TemplateItem } from "@/lib/types";

export type TemplateBuilderInput = {
  name: string;
  cadence: TemplateCadence;
  description: string;
  items: TemplateItem[];
};

export type TemplateBuilderDialogProps = {
  open: boolean;
  onClose: () => void;
  onSave: (input: TemplateBuilderInput) => void;
};

const CADENCES: TemplateCadence[] = ["Quarterly", "Annual", "Custom"];

/**
 * Build a new objective template from a live, in-dialog list of objectives
 * (category · title · description each). Port of prototype `openTemplateBuilder`.
 */
export function TemplateBuilderDialog({ open, onClose, onSave }: TemplateBuilderDialogProps) {
  const [name, setName] = useState("");
  const [cadence, setCadence] = useState<TemplateCadence>("Quarterly");
  const [items, setItems] = useState<TemplateItem[]>([]);

  const [itemCategory, setItemCategory] = useState<ObjectiveCategory>("organization");
  const [itemTitle, setItemTitle] = useState("");
  const [itemDescription, setItemDescription] = useState("");

  const [itemError, setItemError] = useState("");
  const [saveError, setSaveError] = useState("");

  const reset = () => {
    setName("");
    setCadence("Quarterly");
    setItems([]);
    setItemCategory("organization");
    setItemTitle("");
    setItemDescription("");
    setItemError("");
    setSaveError("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleAddItem = () => {
    const title = itemTitle.trim();
    if (!title) {
      setItemError("Give the objective a title before adding.");
      return;
    }
    setItems((prev) => [...prev, { category: itemCategory, title, description: itemDescription.trim() }]);
    setItemTitle("");
    setItemDescription("");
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
      cadence,
      description: `${items.length} objective${items.length === 1 ? "" : "s"} · ${cadence.toLowerCase()}`,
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
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Template name"
              placeholder="e.g. Q Engineering Baseline"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              label="Cadence"
              value={cadence}
              onChange={(e) => setCadence(e.target.value as TemplateCadence)}
              fullWidth
            >
              {CADENCES.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        <Paper variant="outlined" sx={{ p: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
            Add objective
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                label="Category"
                value={itemCategory}
                onChange={(e) => setItemCategory(e.target.value as ObjectiveCategory)}
                fullWidth
              >
                <MenuItem value="organization">Organization</MenuItem>
                <MenuItem value="personal">Personal</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Title"
                placeholder="e.g. Improve Code Quality"
                value={itemTitle}
                onChange={(e) => setItemTitle(e.target.value)}
                fullWidth
              />
            </Grid>
          </Grid>
          <TextField
            label="Description"
            placeholder="What should this objective achieve?"
            value={itemDescription}
            onChange={(e) => setItemDescription(e.target.value)}
            multiline
            minRows={2}
            fullWidth
            sx={{ mt: 2 }}
          />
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
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
                      <Tag>{item.category === "organization" ? "Org" : "Personal"}</Tag>
                    </Stack>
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
