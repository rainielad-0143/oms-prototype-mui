"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { EvidenceSource, Objective } from "@/lib/types";

const EVIDENCE_SOURCES: EvidenceSource[] = ["GitHub", "Backlog", "Slack", "Manual"];

export type AttachEvidenceInput = {
  objId: number;
  src: EvidenceSource;
  text: string;
};

export type AttachEvidenceDialogProps = {
  open: boolean;
  objectives: Objective[];
  onClose: () => void;
  onAttach: (input: AttachEvidenceInput) => void;
  showToast: (message: string) => void;
};

/**
 * "+ Attach evidence" — leader manually attaches supporting evidence to one
 * of the team's current-period objectives. Port of prototype
 * `openAttachEvidence`.
 */
export function AttachEvidenceDialog({
  open,
  objectives,
  onClose,
  onAttach,
  showToast,
}: AttachEvidenceDialogProps) {
  const defaultObjId = objectives[0]?.id ?? "";

  const [objId, setObjId] = useState<number | "">(defaultObjId);
  const [src, setSrc] = useState<EvidenceSource>("Manual");
  const [text, setText] = useState("");

  const reset = () => {
    setObjId(defaultObjId);
    setSrc("Manual");
    setText("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleAttach = () => {
    if (objId === "") {
      showToast("Pick an objective.");
      return;
    }
    if (!text.trim()) {
      showToast("Describe the evidence.");
      return;
    }
    onAttach({ objId, src, text: text.trim() });
    reset();
    onClose();
    showToast("Evidence attached and curated.");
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
        <TextField
          select
          label="Objective"
          value={objId}
          onChange={(e) => setObjId(Number(e.target.value))}
          fullWidth
        >
          {objectives.map((o) => (
            <MenuItem key={o.id} value={o.id}>
              {o.owner} — {o.title}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Source"
          value={src}
          onChange={(e) => setSrc(e.target.value as EvidenceSource)}
          fullWidth
        >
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
      </Stack>
    </AppDialog>
  );
}

export default AttachEvidenceDialog;
