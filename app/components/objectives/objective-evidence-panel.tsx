"use client";

import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Badge } from "@/app/components/ui/badge";
import { Tag } from "@/app/components/ui/tag";
import { AttachEvidenceDialog } from "./attach-evidence-dialog";
import { EditEvidenceRequirementsDialog, type EditEvidenceRequirementsInput } from "./edit-evidence-requirements-dialog";
import type { EvidenceSource, Objective } from "@/lib/types";

export type ObjectiveEvidencePanelProps = {
  objective: Objective;
  /** Leader-only edit controls (curate/remove/attach/edit requirements); every role reads. */
  canEdit: boolean;
  onToggleCurated?: (index: number) => void;
  onRemoveEvidence?: (index: number) => void;
  onAttachEvidence?: (input: { src: EvidenceSource; text: string }) => void;
  onEditRequirements?: (input: EditEvidenceRequirementsInput) => void;
  /** Card usage: a collapsible Accordion. Detail-modal usage: a static expanded block. */
  collapsible?: boolean;
  defaultExpanded?: boolean;
};

/**
 * Evidence & Measurement — per-objective definition (how it's measured, what's
 * expected, sources, notes) plus collected evidence items. Leader-only editing
 * (curate/remove/attach/edit requirements); every role reads. Renders as a
 * collapsible "Evidence & Measurement (n)" panel on the objective card, or a
 * static expanded block in the read-only detail modal. Port of prototype
 * `ObjEvidence.panel` / `.block`.
 */
export function ObjectiveEvidencePanel({
  objective,
  canEdit,
  onToggleCurated,
  onRemoveEvidence,
  onAttachEvidence,
  onEditRequirements,
  collapsible = true,
  defaultExpanded,
}: ObjectiveEvidencePanelProps) {
  const [attachOpen, setAttachOpen] = useState(false);
  const [editReqOpen, setEditReqOpen] = useState(false);
  const evidence = objective.evidence;

  const body = (
    <>
      <Grid container spacing={1.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12 }}>
            How it&apos;s measured
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.25 }}>
            {objective.measurement || "Not defined"}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12 }}>
            Evidence expected
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.25 }}>
            {objective.evidenceExpected || "Not defined"}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12 }}>
            Sources
          </Typography>
          <Stack direction="row" spacing={0.75} sx={{ mt: 0.5, flexWrap: "wrap", rowGap: 0.5 }}>
            {objective.evidenceSources.length ? (
              objective.evidenceSources.map((s) => <Tag key={s}>{s}</Tag>)
            ) : (
              <Typography variant="body2" color="text.secondary">
                —
              </Typography>
            )}
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12 }}>
            Notes
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.25 }}>
            {objective.evidenceNotes || "—"}
          </Typography>
        </Grid>
      </Grid>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 2, mb: 1 }}>
        Collected evidence — auto-collected from GitHub · Backlog · Slack, plus manual
      </Typography>
      {evidence.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No evidence collected yet.
        </Typography>
      ) : (
        <Stack spacing={1}>
          {evidence.map((e, i) => (
            <Stack key={`${e.src}-${i}`} direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Tag>{e.src}</Tag>
              <Typography variant="body2" sx={{ flex: 1, minWidth: 0 }}>
                {e.text}
              </Typography>
              <Badge tone={e.curated ? "green" : "gray"} label={e.curated ? "Curated" : "Uncurated"} />
              {canEdit && (
                <>
                  <Button size="small" onClick={() => onToggleCurated?.(i)}>
                    {e.curated ? "Uncurate" : "Curate"}
                  </Button>
                  <IconButton size="small" aria-label={`Remove evidence: ${e.text}`} onClick={() => onRemoveEvidence?.(i)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </>
              )}
            </Stack>
          ))}
        </Stack>
      )}

      {canEdit ? (
        <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
          <Button size="small" onClick={() => setEditReqOpen(true)}>
            Edit requirements
          </Button>
          <Button size="small" variant="contained" onClick={() => setAttachOpen(true)}>
            + Attach evidence
          </Button>
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          Evidence requirements are managed by your leader.
        </Typography>
      )}
    </>
  );

  const dialogs = (
    <>
      <AttachEvidenceDialog
        open={attachOpen}
        objectiveTitle={objective.title}
        onClose={() => setAttachOpen(false)}
        onAttach={(input) => {
          onAttachEvidence?.(input);
          setAttachOpen(false);
        }}
      />
      <EditEvidenceRequirementsDialog
        open={editReqOpen}
        objective={objective}
        onClose={() => setEditReqOpen(false)}
        onSave={(input) => {
          onEditRequirements?.(input);
          setEditReqOpen(false);
        }}
      />
    </>
  );

  if (!collapsible) {
    return (
      <Box>
        <Divider />
        <Typography sx={{ fontWeight: 700, mt: 1.5 }}>Evidence &amp; Measurement</Typography>
        <Box sx={{ mt: 1 }}>{body}</Box>
        {canEdit && dialogs}
      </Box>
    );
  }

  return (
    <Accordion
      defaultExpanded={defaultExpanded}
      disableGutters
      square
      elevation={0}
      sx={{ "&:before": { display: "none" }, bgcolor: "transparent" }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
          Evidence &amp; Measurement{" "}
          <Typography component="span" variant="body2" color="text.secondary">
            ({evidence.length})
          </Typography>
        </Typography>
      </AccordionSummary>
      <AccordionDetails>{body}</AccordionDetails>
      {canEdit && dialogs}
    </Accordion>
  );
}

export default ObjectiveEvidencePanel;
