"use client";

import Button from "@mui/material/Button";
import CheckIcon from "@mui/icons-material/Check";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { CheckList } from "@/app/components/ui/check-list";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { StatusChip } from "@/app/components/ui/status-chip";
import { Tag } from "@/app/components/ui/tag";
import { statusToTone } from "@/app/components/analytics/objective-progress-rows";
import { OBJECTIVES } from "@/lib/data/objectives";

export type ObjectiveDetailDialogProps = {
  /** Objective id to display, or `null` to keep the dialog closed. */
  objectiveId: number | null;
  onClose: () => void;
};

/**
 * Objective detail — header (title/status/weight/due), description,
 * progress, Success Criteria, and Evidence. Id-driven + standalone so it is
 * reusable as-is from Phase 07 (leader viewing a team member's objective).
 * Port of prototype `openDetailModal`. "Edit" is a stub (closes only).
 */
export function ObjectiveDetailDialog({ objectiveId, onClose }: ObjectiveDetailDialogProps) {
  const objective = objectiveId != null ? OBJECTIVES.find((o) => o.id === objectiveId) : undefined;
  const open = objective != null;

  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={objective ? objective.title : ""}
      actions={
        <>
          <Button onClick={onClose}>Close</Button>
          <Button variant="contained" onClick={onClose}>
            Edit Objective
          </Button>
        </>
      }
    >
      {objective && (
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center", flexWrap: "wrap" }}>
            <StatusChip status={objective.status} />
            <Typography variant="body2" color="text.secondary">
              Weight {objective.weight}%
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Due {objective.target}
            </Typography>
          </Stack>

          <Typography color="text.secondary">{objective.description}</Typography>

          <Divider />
          <Stack spacing={1}>
            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ fontWeight: 700 }}>Progress</Typography>
              <Typography color="text.secondary">{objective.progress}%</Typography>
            </Stack>
            <ProgressBar value={objective.progress} tone={statusToTone(objective.status)} />
          </Stack>

          <Divider />
          <Stack spacing={1}>
            <Typography sx={{ fontWeight: 700 }}>Success Criteria</Typography>
            <CheckList items={objective.criteria} />
          </Stack>

          <Divider />
          <Stack spacing={1}>
            <Typography sx={{ fontWeight: 700 }}>Evidence</Typography>
            <Typography variant="body2" color="text.secondary">
              Auto-collected from GitHub · Backlog · Slack
            </Typography>
            {objective.evidence.length === 0 ? (
              <Typography color="text.secondary">No evidence collected yet.</Typography>
            ) : (
              <Stack spacing={1}>
                {objective.evidence.map((e, i) => (
                  <Stack
                    key={`${e.src}-${i}`}
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <CheckIcon fontSize="small" sx={{ color: "success.main", flexShrink: 0 }} />
                    <Typography sx={{ flex: 1 }}>{e.text}</Typography>
                    <Tag>{e.src}</Tag>
                  </Stack>
                ))}
              </Stack>
            )}
          </Stack>
        </Stack>
      )}
    </AppDialog>
  );
}

export default ObjectiveDetailDialog;
