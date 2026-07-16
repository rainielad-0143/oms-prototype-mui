"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { EvidenceSource } from "@/lib/types";

const EVIDENCE_SOURCES: EvidenceSource[] = ["GitHub", "Backlog", "Slack", "Manual"];

export type AttachEvidenceDialogProps = {
  open: boolean;
  /** Title of the objective evidence is being attached to (display only). */
  objectiveTitle: string;
  onClose: () => void;
  onAttach: (input: { src: EvidenceSource; text: string }) => void;
};

/**
 * "+ Attach evidence" — leader manually attaches supporting evidence to this
 * objective. Scoped to a single objective (unlike the deleted evidence-review
 * page's cross-objective picker), since it's now rendered per objective card.
 * Port of prototype `ObjEvidence.openAttach`.
 */
export function AttachEvidenceDialog({ open, objectiveTitle, onClose, onAttach }: AttachEvidenceDialogProps) {
  const [src, setSrc] = useState<EvidenceSource>("Manual");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const reset = () => {
    setSrc("Manual");
    setText("");
    setError("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleAttach = () => {
    if (!text.trim()) {
      setError("Describe the evidence.");
      return;
    }
    onAttach({ src, text: text.trim() });
    reset();
  };

  return (
    <AppDialog
      open={open}
      onClose={handleClose}
      title="Attach evidence"
      actions={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleAttach}>
            Attach
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
          {objectiveTitle}
        </Typography>
        <TextField select label="Source" value={src} onChange={(e) => setSrc(e.target.value as EvidenceSource)} fullWidth>
          {EVIDENCE_SOURCES.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Evidence"
          placeholder="Describe the supporting evidence…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          multiline
          minRows={3}
          fullWidth
        />
        {error && (
          <Typography variant="body2" color="error.main">
            {error}
          </Typography>
        )}
      </Stack>
    </AppDialog>
  );
}

export default AttachEvidenceDialog;
