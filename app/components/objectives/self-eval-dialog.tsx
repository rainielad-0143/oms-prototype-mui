"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { KeyResultList } from "./key-result-list";
import type { KeyResult, Objective } from "@/lib/types";

export type SelfEvalDialogProps = {
  /** The objective being self-evaluated, or null when closed. */
  objective: Objective | null;
  onClose: () => void;
  /** Commits the achieved %/report and any changed key-result current values together. */
  onSave: (input: { selfPercent: number; selfReport: string }, keyResults: KeyResult[]) => void;
};

/**
 * Self-assessment editor, opened by the card's "✎ Evaluate" button — Achieved
 * % + report + per-KR current-value inputs, saved together. Hard gate: can't
 * save 100% while the objective requires proof of output and none is attached.
 * Port of prototype `openSelfEval`.
 */
export function SelfEvalDialog({ objective, onClose, onSave }: SelfEvalDialogProps) {
  // Kept as `number | ""` (not forced to 0) so clearing the field while
  // typing doesn't immediately snap the input back to "0" — only `handleSave`
  // coerces the final value to a number, since `Objective.selfPercent` stays
  // a plain `number`.
  const [selfPercent, setSelfPercent] = useState<number | "">(0);
  const [selfReport, setSelfReport] = useState("");
  const [keyResults, setKeyResults] = useState<KeyResult[]>([]);
  const [error, setError] = useState("");
  const [seededFor, setSeededFor] = useState<number | null>(null);

  // Seed the working draft from the objective each time a different one opens.
  if (objective && seededFor !== objective.id) {
    setSelfPercent(objective.selfPercent);
    setSelfReport(objective.selfReport);
    setKeyResults(objective.keyResults.map((kr) => ({ ...kr })));
    setError("");
    setSeededFor(objective.id);
  }
  if (!objective && seededFor !== null) setSeededFor(null);

  const handleClose = () => {
    setError("");
    onClose();
  };

  const handleSave = () => {
    if (!objective) return;
    const pct = Math.max(0, Math.min(100, Number(selfPercent) || 0));
    const proofSatisfied = !objective.requiresProof || objective.proofs.length > 0;
    if (pct === 100 && !proofSatisfied) {
      setError("Attach proof of output before marking this objective 100% complete.");
      return;
    }
    onSave({ selfPercent: pct, selfReport }, keyResults);
    onClose();
  };

  return (
    <AppDialog
      open={objective != null}
      onClose={handleClose}
      title="Self Evaluation"
      actions={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </>
      }
    >
      {objective && (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
            {objective.title}
          </Typography>
          <TextField
            label="Achieved %"
            type="number"
            size="small"
            value={selfPercent}
            onChange={(e) => setSelfPercent(e.target.value === "" ? "" : Number(e.target.value))}
            slotProps={{ htmlInput: { min: 0, max: 100 } }}
            sx={{ maxWidth: 140 }}
          />
          <TextField
            label="Achievement report"
            placeholder="Explain your progress and the reason for this percentage…"
            multiline
            minRows={3}
            value={selfReport}
            onChange={(e) => setSelfReport(e.target.value)}
            fullWidth
          />
          <KeyResultList
            keyResults={keyResults}
            editable
            onChangeCurrent={(i, current) =>
              setKeyResults((prev) => prev.map((kr, idx) => (idx === i ? { ...kr, current } : kr)))
            }
          />
          {error && (
            <Typography variant="body2" color="error.main">
              {error}
            </Typography>
          )}
        </Stack>
      )}
    </AppDialog>
  );
}

export default SelfEvalDialog;
