"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { Badge } from "@/app/components/ui/badge";
import { KeyResultList } from "./key-result-list";
import { objAchieved, isSelfEditable } from "@/lib/data/objective-status";
import type { Objective } from "@/lib/types";

export type ObjectiveAssessmentCardProps = {
  objective: Objective;
  currentPeriod: string;
  /** Commit the owner's self-assessment (only called while unlocked). */
  onSaveSelf: (id: number, input: { selfPercent: number; selfReport: string }) => void;
  /** Owner edits a key result's current value inline (unlocked objectives). */
  onChangeKeyResultCurrent?: (objId: number, index: number, current: number) => void;
  /** Open the key-result editor for this objective. */
  onEditKeyResults?: (objective: Objective) => void;
};

/**
 * One objective as a card with a two-column Self | Manager assessment. The
 * Self column is editable inline (number + report) only while the objective
 * is in the current period and not yet manager-evaluated; otherwise it is
 * read-only with a lock note. The Manager column shows the evaluation or an
 * "Awaiting manager evaluation" placeholder. Port of prototype `objectiveCard`.
 *
 * Mount with `key={objective.id}` so the local edit buffer resets per objective.
 */
export function ObjectiveAssessmentCard({
  objective,
  currentPeriod,
  onSaveSelf,
  onChangeKeyResultCurrent,
  onEditKeyResults,
}: ObjectiveAssessmentCardProps) {
  const achieved = objAchieved(objective);
  const evaluated = objective.managerPercent != null;
  const canEdit = isSelfEditable(objective, currentPeriod);

  const [selfPercent, setSelfPercent] = useState(objective.selfPercent);
  const [selfReport, setSelfReport] = useState(objective.selfReport);

  const commit = () => {
    onSaveSelf(objective.id, {
      selfPercent: Math.max(0, Math.min(100, Number(selfPercent) || 0)),
      selfReport,
    });
  };

  return (
    <SectionCard
      title={objective.title}
      hint={objective.period}
      action={
        <Badge
          tone={evaluated ? "green" : "gray"}
          label={`${evaluated ? "Evaluated" : "In progress"} · ${achieved}%`}
        />
      }
    >
      <Stack spacing={1.5}>
        <Typography variant="body2" color="text.secondary">
          {objective.description}
        </Typography>
        <Divider />
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12, display: "block", mb: 1 }}>
              Self evaluation
            </Typography>
            {canEdit ? (
              <Stack spacing={1.5}>
                <TextField
                  label="Achieved %"
                  type="number"
                  size="small"
                  value={selfPercent}
                  onChange={(e) => setSelfPercent(Number(e.target.value))}
                  onBlur={commit}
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
                  onBlur={commit}
                />
              </Stack>
            ) : (
              <Box>
                <Typography>
                  <Box component="span" sx={{ fontWeight: 700 }}>
                    {objective.selfPercent != null ? `${objective.selfPercent}%` : "—"}
                  </Box>
                  <Box component="span" sx={{ color: "text.secondary" }}>
                    {" "}
                    · self-assessed
                  </Box>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                  {objective.selfReport || "No report provided."}
                </Typography>
                {evaluated && currentPeriod === objective.period && (
                  <Typography variant="body2" color="text.disabled" sx={{ mt: 0.75 }}>
                    🔒 Locked after manager evaluation
                  </Typography>
                )}
              </Box>
            )}
            <KeyResultList
              keyResults={objective.keyResults}
              editable={canEdit}
              onChangeCurrent={(i, current) => onChangeKeyResultCurrent?.(objective.id, i, current)}
              onEdit={() => onEditKeyResults?.(objective)}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12, display: "block", mb: 1 }}>
              Manager evaluation
            </Typography>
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
          </Grid>
        </Grid>
      </Stack>
    </SectionCard>
  );
}

export default ObjectiveAssessmentCard;
