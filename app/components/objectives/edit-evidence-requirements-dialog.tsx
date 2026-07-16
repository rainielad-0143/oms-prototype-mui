"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { EvidenceSource, Objective } from "@/lib/types";

const EVIDENCE_SOURCES: EvidenceSource[] = ["GitHub", "Backlog", "Slack", "Manual"];

export type EditEvidenceRequirementsInput = {
  measurement: string;
  evidenceExpected: string;
  evidenceSources: EvidenceSource[];
  evidenceNotes: string;
};

export type EditEvidenceRequirementsDialogProps = {
  open: boolean;
  objective: Objective;
  onClose: () => void;
  onSave: (input: EditEvidenceRequirementsInput) => void;
};

/**
 * Leader-only "Edit requirements" — how success is measured, what evidence is
 * expected, sources, and notes for this objective's Evidence & Measurement
 * definition. Port of prototype `ObjEvidence.openEditDef`.
 */
export function EditEvidenceRequirementsDialog({
  open,
  objective,
  onClose,
  onSave,
}: EditEvidenceRequirementsDialogProps) {
  const [measurement, setMeasurement] = useState("");
  const [evidenceExpected, setEvidenceExpected] = useState("");
  const [sources, setSources] = useState<EvidenceSource[]>([]);
  const [notes, setNotes] = useState("");
  const [seededForOpen, setSeededForOpen] = useState(false);

  // Re-seed the draft from the objective every time the dialog opens (mirrors
  // the `seededFor` pattern used by the other objective dialogs).
  if (open && !seededForOpen) {
    setMeasurement(objective.measurement);
    setEvidenceExpected(objective.evidenceExpected);
    setSources(objective.evidenceSources);
    setNotes(objective.evidenceNotes);
    setSeededForOpen(true);
  }
  if (!open && seededForOpen) setSeededForOpen(false);

  const handleSourcesChange = (event: SelectChangeEvent<EvidenceSource[]>) => {
    const next = event.target.value;
    setSources(typeof next === "string" ? (next.split(",") as EvidenceSource[]) : next);
  };

  const handleSave = () => {
    onSave({
      measurement: measurement.trim(),
      evidenceExpected: evidenceExpected.trim(),
      evidenceSources: sources,
      evidenceNotes: notes.trim(),
    });
  };

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title="Edit evidence requirements"
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
          {objective.title}
        </Typography>
        <TextField
          label="How it's measured"
          placeholder="e.g. Unit test coverage reaches 80%"
          value={measurement}
          onChange={(e) => setMeasurement(e.target.value)}
          multiline
          minRows={2}
          fullWidth
        />
        <TextField
          label="Evidence expected"
          placeholder="What proof demonstrates success?"
          value={evidenceExpected}
          onChange={(e) => setEvidenceExpected(e.target.value)}
          multiline
          minRows={2}
          fullWidth
        />
        <Stack spacing={0.5}>
          <InputLabel id="evidence-sources-label" shrink>
            Sources
          </InputLabel>
          <Select
            labelId="evidence-sources-label"
            multiple
            displayEmpty
            value={sources}
            onChange={handleSourcesChange}
            renderValue={(selected) =>
              selected.length ? (
                <Stack direction="row" spacing={0.5} sx={{ flexWrap: "wrap", rowGap: 0.5 }}>
                  {selected.map((option) => (
                    <Chip key={option} label={option} size="small" />
                  ))}
                </Stack>
              ) : (
                "Select source(s)…"
              )
            }
          >
            {EVIDENCE_SOURCES.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </Select>
        </Stack>
        <TextField
          label="Notes"
          placeholder="Anything reviewers should know…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          multiline
          minRows={2}
          fullWidth
        />
      </Stack>
    </AppDialog>
  );
}

export default EditEvidenceRequirementsDialog;
