"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { Tag } from "@/app/components/ui/tag";
import type { KeyResult, Objective } from "@/lib/types";

export type KeyResultsDialogProps = {
  /** The objective whose key results are being edited, or null when closed. */
  objective: Objective | null;
  onClose: () => void;
  onSave: (objectiveId: number, keyResults: KeyResult[]) => void;
};

type Draft = Omit<KeyResult, "id" | "managerScore"> & { id?: string; managerScore?: number | null };

const EMPTY_FORM = { title: "", unit: "%", start: 0, target: 100, current: 0 };

/**
 * Owner-side key-result editor — add / remove measurable key results for an
 * objective (title, unit, start → target, current). Manager scores are
 * preserved on existing KRs. Port of the prototype `ObjOKR.editKRs` modal.
 */
export function KeyResultsDialog({ objective, onClose, onSave }: KeyResultsDialogProps) {
  const [items, setItems] = useState<Draft[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [seededFor, setSeededFor] = useState<number | null>(null);

  // Seed the working list from the objective each time a different one opens.
  if (objective && seededFor !== objective.id) {
    setItems(objective.keyResults.map((k) => ({ ...k })));
    setForm(EMPTY_FORM);
    setError("");
    setSeededFor(objective.id);
  }
  if (!objective && seededFor !== null) setSeededFor(null);

  const addItem = () => {
    if (!form.title.trim()) {
      setError("Give the key result a title.");
      return;
    }
    setItems((prev) => [...prev, { ...form, title: form.title.trim(), unit: form.unit.trim() || "%", managerScore: null }]);
    setForm(EMPTY_FORM);
    setError("");
  };

  const removeItem = (index: number) => setItems((prev) => prev.filter((_, i) => i !== index));

  const save = () => {
    if (!objective) return;
    const keyResults: KeyResult[] = items.map((k, i) => ({
      id: k.id ?? `kr${objective.id}-new${i + 1}`,
      title: k.title,
      unit: k.unit,
      start: k.start,
      target: k.target,
      current: k.current,
      managerScore: k.managerScore ?? null,
    }));
    onSave(objective.id, keyResults);
    onClose();
  };

  return (
    <AppDialog
      open={objective != null}
      onClose={onClose}
      title="Key Results"
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save key results
          </Button>
        </>
      }
    >
      {objective && (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            {objective.title} · each key result is measured start → target.
          </Typography>

          <Box sx={{ border: "1px solid", borderColor: "divider", borderRadius: "9px", p: 2 }}>
            <Grid container spacing={1.5}>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Title"
                  placeholder="e.g. Unit test coverage"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Unit"
                  placeholder="% / tix / days"
                  value={form.unit}
                  onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <TextField fullWidth size="small" type="number" label="Start" value={form.start} onChange={(e) => setForm((f) => ({ ...f, start: Number(e.target.value) }))} />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <TextField fullWidth size="small" type="number" label="Current" value={form.current} onChange={(e) => setForm((f) => ({ ...f, current: Number(e.target.value) }))} />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <TextField fullWidth size="small" type="number" label="Target" value={form.target} onChange={(e) => setForm((f) => ({ ...f, target: Number(e.target.value) }))} />
              </Grid>
            </Grid>
            <Button size="small" onClick={addItem} sx={{ mt: 1.5 }}>
              + Add key result
            </Button>
            {error && (
              <Typography variant="body2" color="error.main" sx={{ mt: 1 }}>
                {error}
              </Typography>
            )}
          </Box>

          <Stack spacing={1}>
            {items.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No key results yet.
              </Typography>
            ) : (
              items.map((k, i) => (
                <Stack key={k.id ?? i} direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <Typography sx={{ fontWeight: 600, flex: 1 }}>{k.title}</Typography>
                  <Tag>
                    {k.start}→{k.target} {k.unit}
                  </Tag>
                  <IconButton size="small" aria-label={`Remove ${k.title}`} onClick={() => removeItem(i)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))
            )}
          </Stack>
        </Stack>
      )}
    </AppDialog>
  );
}

export default KeyResultsDialog;
