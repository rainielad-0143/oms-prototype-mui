"use client";

import { useState } from "react";
import type { ChangeEvent, MouseEvent } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import type { Proof } from "@/lib/types";

export type SubmitProofDialogProps = {
  open: boolean;
  objectiveTitle: string;
  onClose: () => void;
  onSubmit: (proof: Proof) => void;
};

type ProofKind = Proof["kind"];

/**
 * Submit-proof modal — Link (URL + optional label) or Image (file → in-memory
 * object URL preview via `URL.createObjectURL`; clears on reload, no backend).
 * Port of prototype `ObjProof.openSubmit`.
 */
export function SubmitProofDialog({ open, objectiveTitle, onClose, onSubmit }: SubmitProofDialogProps) {
  const [kind, setKind] = useState<ProofKind>("link");
  const [url, setUrl] = useState("");
  const [label, setLabel] = useState("");
  const [picked, setPicked] = useState<{ value: string; name: string } | null>(null);
  const [error, setError] = useState("");

  const reset = () => {
    setKind("link");
    setUrl("");
    setLabel("");
    setPicked(null);
    setError("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleKindChange = (_event: MouseEvent<HTMLElement>, next: ProofKind | null) => {
    if (next) {
      setKind(next);
      setError("");
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPicked(null);
      return;
    }
    setPicked({ value: URL.createObjectURL(file), name: file.name });
  };

  const handleSubmit = () => {
    if (kind === "link") {
      const trimmedUrl = url.trim();
      if (!trimmedUrl) {
        setError("Paste a link to attach.");
        return;
      }
      onSubmit({ kind: "link", value: trimmedUrl, name: label.trim() });
    } else {
      if (!picked) {
        setError("Choose an image to attach.");
        return;
      }
      onSubmit({ kind: "image", value: picked.value, name: picked.name });
    }
    handleClose();
  };

  return (
    <AppDialog
      open={open}
      onClose={handleClose}
      title="Submit proof of output"
      actions={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Attach
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
          {objectiveTitle}
        </Typography>
        <ToggleButtonGroup exclusive value={kind} onChange={handleKindChange} size="small" aria-label="Proof kind">
          <ToggleButton value="link" aria-label="Link">
            🔗 Link
          </ToggleButton>
          <ToggleButton value="image" aria-label="Image">
            🖼 Image
          </ToggleButton>
        </ToggleButtonGroup>

        {kind === "link" ? (
          <Stack spacing={2}>
            <TextField
              label="Link"
              placeholder="https://github.com/org/repo/pull/42"
              helperText="Repo, PR, or doc URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              fullWidth
            />
            <TextField
              label="Label"
              placeholder="e.g. Coverage PR"
              helperText="Optional"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              fullWidth
            />
          </Stack>
        ) : (
          <Stack spacing={1}>
            <Button component="label" variant="outlined">
              Choose image
              <input type="file" accept="image/*" hidden onChange={handleFileChange} />
            </Button>
            {picked && (
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Box
                  component="img"
                  src={picked.value}
                  alt={picked.name}
                  sx={{ width: 64, height: 64, objectFit: "cover", borderRadius: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {picked.name}
                </Typography>
              </Stack>
            )}
          </Stack>
        )}

        {error && (
          <Typography variant="body2" color="error.main">
            {error}
          </Typography>
        )}
      </Stack>
    </AppDialog>
  );
}

export default SubmitProofDialog;
