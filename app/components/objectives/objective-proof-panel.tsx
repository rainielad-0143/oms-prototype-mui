"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import LinkIcon from "@mui/icons-material/Link";
import { Badge } from "@/app/components/ui/badge";
import { SubmitProofDialog } from "./submit-proof-dialog";
import type { Objective, Proof } from "@/lib/types";

export type ObjectiveProofPanelProps = {
  objective: Objective;
  /** The owner may add/remove proof only on their own current, unlocked objective. */
  canSubmit: boolean;
  onSubmit: (proof: Proof) => void;
  onRemove: (index: number) => void;
};

/**
 * Proof of Output — rendered only when `objective.requiresProof`. Distinct
 * from Evidence & Measurement (leader's auto-collected view): this is
 * submitted by the owner (link or image) to demonstrate their result. Port of
 * prototype `ObjProof.panel`.
 */
export function ObjectiveProofPanel({ objective, canSubmit, onSubmit, onRemove }: ObjectiveProofPanelProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  if (!objective.requiresProof) return null;

  const proofs = objective.proofs;

  return (
    <Box sx={{ mt: 1.5, pt: 1.25, borderTop: "1px solid", borderColor: "divider" }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12 }}>
          Proof of Output
        </Typography>
        <Badge tone={proofs.length ? "green" : "red"} label={proofs.length ? "Proof attached" : "Proof required"} />
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 1 }}>
        Attach a link (repo, PR, doc) or upload an image (e.g. a certificate) to evidence your result.
      </Typography>

      {proofs.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No proof submitted yet.
        </Typography>
      ) : (
        <Stack spacing={1}>
          {proofs.map((p, i) => (
            <Stack key={`${p.kind}-${i}`} direction="row" spacing={1} sx={{ alignItems: "center" }}>
              {p.kind === "image" ? (
                <Box
                  component="img"
                  src={p.value}
                  alt={p.name}
                  sx={{ width: 40, height: 40, objectFit: "cover", borderRadius: 1, flexShrink: 0 }}
                />
              ) : (
                <LinkIcon fontSize="small" sx={{ color: "text.secondary", flexShrink: 0 }} />
              )}
              {p.kind === "link" ? (
                <Link href={p.value} target="_blank" rel="noopener" sx={{ flex: 1, minWidth: 0 }}>
                  {p.name || p.value}
                </Link>
              ) : (
                <Typography variant="body2" sx={{ flex: 1, minWidth: 0 }}>
                  {p.name}
                </Typography>
              )}
              {canSubmit && (
                <IconButton size="small" aria-label={`Remove ${p.name || p.value}`} onClick={() => onRemove(i)}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Stack>
          ))}
        </Stack>
      )}

      {canSubmit && (
        <Button size="small" onClick={() => setDialogOpen(true)} sx={{ mt: 1 }}>
          + Submit proof
        </Button>
      )}

      <SubmitProofDialog
        open={dialogOpen}
        objectiveTitle={objective.title}
        onClose={() => setDialogOpen(false)}
        onSubmit={(proof) => {
          onSubmit(proof);
          setDialogOpen(false);
        }}
      />
    </Box>
  );
}

export default ObjectiveProofPanel;
