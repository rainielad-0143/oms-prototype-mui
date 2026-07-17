"use client";

import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import EditIcon from "@mui/icons-material/Edit";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { Badge } from "@/app/components/ui/badge";
import { KeyResultList } from "./key-result-list";
import { ObjectiveProofPanel } from "./objective-proof-panel";
import { ObjectiveEvidencePanel } from "./objective-evidence-panel";
import { SelfEvalDialog } from "./self-eval-dialog";
import { useRole } from "@/app/providers/role-provider";
import { objAchieved, isSelfEditable, periodEnd, selfNeverEvaluated } from "@/lib/data/objective-status";
import type { EditEvidenceRequirementsInput } from "./edit-evidence-requirements-dialog";
import type { EvidenceSource, KeyResult, Objective, Proof } from "@/lib/types";

export type ObjectiveAssessmentCardProps = {
  objective: Objective;
  currentPeriod: string;
  /** Commit the owner's self-assessment (only called while unlocked). */
  onSaveSelf: (id: number, input: { selfPercent: number; selfReport: string }) => void;
  /** Owner edits a key result's current value inline (unlocked objectives). */
  onChangeKeyResultCurrent?: (objId: number, index: number, current: number) => void;
  /** Open the key-result editor for this objective. */
  onEditKeyResults?: (objective: Objective) => void;
  /** Owner attaches a new Proof of Output. */
  onAddProof?: (objId: number, proof: Proof) => void;
  /** Owner removes a previously-attached proof. */
  onRemoveProof?: (objId: number, index: number) => void;
  /** Leader toggles `curated` on an evidence item. */
  onToggleEvidenceCurated?: (objId: number, index: number) => void;
  /** Leader removes an evidence item. */
  onRemoveEvidence?: (objId: number, index: number) => void;
  /** Leader attaches a new evidence item. */
  onAttachEvidence?: (objId: number, input: { src: EvidenceSource; text: string }) => void;
  /** Leader edits the Evidence & Measurement definition. */
  onEditEvidenceRequirements?: (objId: number, input: EditEvidenceRequirementsInput) => void;
  /** Owner archives this objective (only offered for the current period). */
  onArchive?: (objId: number) => void;
  /**
   * Progressive disclosure: when `false`, the card shows only its compact
   * summary (status + primary "Evaluate" action); the full detail is revealed
   * on expand. Defaults to `true` (fully expanded) for standalone consumers.
   */
  expanded?: boolean;
  /**
   * Toggles disclosure. When omitted the card is always expanded and the
   * expand control is hidden (backward-compatible for non-collapsible uses).
   */
  onToggleExpanded?: () => void;
};

/**
 * One objective as a card with collapsible Self Evaluation / Manager
 * Evaluation panels (read-only until acted on). Self-assessment is edited in
 * a modal — opened via "✎ Evaluate" — only while the objective is in the
 * current period and not yet manager-evaluated; the modal commits Achieved %,
 * report, and per-KR current values together. Port of prototype
 * `objectiveCard` / `openSelfEval`.
 *
 * Mount with `key={objective.id}` so the local edit buffer resets per objective.
 */
export function ObjectiveAssessmentCard({
  objective,
  currentPeriod,
  onSaveSelf,
  onChangeKeyResultCurrent,
  onEditKeyResults,
  onAddProof,
  onRemoveProof,
  onToggleEvidenceCurated,
  onRemoveEvidence,
  onAttachEvidence,
  onEditEvidenceRequirements,
  onArchive,
  expanded = true,
  onToggleExpanded,
}: ObjectiveAssessmentCardProps) {
  const { role } = useRole();
  const achieved = objAchieved(objective);
  const evaluated = objective.managerPercent != null;
  const canEdit = isSelfEditable(objective, currentPeriod);
  const canArchive = objective.period === currentPeriod && Boolean(onArchive);

  const [evalOpen, setEvalOpen] = useState(false);

  const neverEvaluated = selfNeverEvaluated(objective);
  const selfSummary = neverEvaluated ? "Not evaluated yet" : `${objective.selfPercent}% · self-assessed`;
  const mgrSummary = evaluated ? `Evaluated · ${objective.managerPercent}%` : "Awaiting evaluation";
  const targetLabel = objective.targetDate || periodEnd(objective.period);

  const handleSaveSelfEval = (
    input: { selfPercent: number; selfReport: string },
    keyResults: KeyResult[],
  ) => {
    onSaveSelf(objective.id, input);
    keyResults.forEach((kr, i) => {
      if (kr.current !== objective.keyResults[i]?.current) {
        onChangeKeyResultCurrent?.(objective.id, i, kr.current);
      }
    });
  };

  return (
    <SectionCard
      title={objective.title}
      hint={`${objective.period} · 🎯 Target ${targetLabel}`}
      action={
        <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
          <Badge
            tone={evaluated ? "green" : "gray"}
            label={`${evaluated ? "Evaluated" : "In progress"} · ${achieved}%`}
          />
          {canArchive && (
            <Tooltip title="Archive this objective">
              <IconButton
                size="small"
                aria-label="Archive this objective"
                onClick={() => onArchive?.(objective.id)}
              >
                <ArchiveOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          {onToggleExpanded && (
            <IconButton
              size="small"
              aria-label={expanded ? "Collapse objective" : "Expand objective"}
              aria-expanded={expanded}
              onClick={onToggleExpanded}
              sx={{
                transition: (theme) => theme.transitions.create("transform"),
                transform: expanded ? "rotate(180deg)" : "none",
              }}
            >
              <ExpandMoreIcon fontSize="small" />
            </IconButton>
          )}
        </Stack>
      }
    >
      {!expanded && (
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography variant="body2" color="text.secondary" noWrap sx={{ minWidth: 0 }}>
            {evaluated ? mgrSummary : selfSummary}
          </Typography>
          {canEdit && (
            <Button
              size="small"
              variant="contained"
              startIcon={<EditIcon />}
              onClick={() => setEvalOpen(true)}
              sx={{ flexShrink: 0 }}
            >
              Evaluate
            </Button>
          )}
        </Stack>
      )}

      <Collapse in={expanded} unmountOnExit>
      <Stack spacing={1.5}>
        <Typography variant="body2" color="text.secondary">
          {objective.description}
        </Typography>
        <Divider />

        <Accordion
          defaultExpanded
          disableGutters
          square
          elevation={0}
          sx={{ "&:before": { display: "none" }, bgcolor: "transparent" }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
              Self Evaluation{" "}
              <Typography component="span" variant="body2" color="text.secondary">
                · {selfSummary}
              </Typography>
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Typography>
                <Box component="span" sx={{ fontWeight: 700 }}>
                  {neverEvaluated ? "—" : `${objective.selfPercent}%`}
                </Box>
                <Box component="span" sx={{ color: "text.secondary" }}>
                  {" "}
                  · achieved
                </Box>
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                {objective.selfReport || "No report provided."}
              </Typography>
              <KeyResultList keyResults={objective.keyResults} />
              {canEdit ? (
                <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => setEvalOpen(true)}
                  >
                    Evaluate
                  </Button>
                  {onEditKeyResults && (
                    <Button size="small" onClick={() => onEditKeyResults(objective)}>
                      Edit key results
                    </Button>
                  )}
                </Stack>
              ) : (
                evaluated && (
                  <Typography variant="body2" color="text.disabled" sx={{ mt: 0.75 }}>
                    🔒 Locked after manager evaluation
                  </Typography>
                )
              )}
            </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion
          disableGutters
          square
          elevation={0}
          sx={{ "&:before": { display: "none" }, bgcolor: "transparent" }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="interSemiBold" sx={{ fontSize: 14 }}>
              Manager Evaluation{" "}
              <Typography component="span" variant="body2" color="text.secondary">
                · {mgrSummary}
              </Typography>
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {evaluated ? (
              <Box>
                <Typography>
                  <Box component="span" sx={{ fontWeight: 700 }}>
                    {objective.managerPercent}%
                  </Box>
                  <Box component="span" sx={{ color: "text.secondary" }}>
                    {" "}
                    · manager
                  </Box>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                  {objective.managerComment || "No comment."}
                </Typography>
              </Box>
            ) : (
              <Badge tone="gray" label="Awaiting manager evaluation" />
            )}
          </AccordionDetails>
        </Accordion>

        <ObjectiveProofPanel
          objective={objective}
          canSubmit={canEdit}
          onSubmit={(proof) => onAddProof?.(objective.id, proof)}
          onRemove={(index) => onRemoveProof?.(objective.id, index)}
        />

        <ObjectiveEvidencePanel
          objective={objective}
          canEdit={role === "leader"}
          onToggleCurated={(index) => onToggleEvidenceCurated?.(objective.id, index)}
          onRemoveEvidence={(index) => onRemoveEvidence?.(objective.id, index)}
          onAttachEvidence={(input) => onAttachEvidence?.(objective.id, input)}
          onEditRequirements={(input) => onEditEvidenceRequirements?.(objective.id, input)}
        />
      </Stack>
      </Collapse>

      <SelfEvalDialog
        objective={evalOpen ? objective : null}
        onClose={() => setEvalOpen(false)}
        onSave={handleSaveSelfEval}
      />
    </SectionCard>
  );
}

export default ObjectiveAssessmentCard;
