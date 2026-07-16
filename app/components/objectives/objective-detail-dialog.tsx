"use client";

import Button from "@mui/material/Button";
import CheckIcon from "@mui/icons-material/Check";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { Tag } from "@/app/components/ui/tag";
import { Badge } from "@/app/components/ui/badge";
import { KeyResultList } from "./key-result-list";
import type { Objective } from "@/lib/types";

export type ObjectiveDetailDialogProps = {
  /** Objective id to display, or `null` to keep the dialog closed. */
  objectiveId: number | null;
  onClose: () => void;
  objectives: Objective[];
};

/**
 * Read-only objective detail — category/period, description, self assessment,
 * manager evaluation, and evidence. Opened from the Feedback "Details" button.
 * Editing self-assessment happens inline on My Objectives (see
 * `objective-assessment-card.tsx`), not here. Port of prototype `openDetailModal`.
 */
export function ObjectiveDetailDialog({ objectiveId, onClose, objectives }: ObjectiveDetailDialogProps) {
  const objective = objectiveId != null ? objectives.find((o) => o.id === objectiveId) : undefined;

  return (
    <AppDialog
      open={objective != null}
      onClose={onClose}
      title={objective ? objective.title : ""}
      actions={
        <Button variant="contained" onClick={onClose}>
          Close
        </Button>
      }
    >
      {objective && (
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
            <Tag>{objective.category === "organization" ? "Organization" : "Personal"}</Tag>
            <Typography variant="body2" color="text.secondary">
              {objective.period}
            </Typography>
          </Stack>

          <Typography color="text.secondary">{objective.description}</Typography>

          <Divider />
          <Stack spacing={0.75}>
            <Typography sx={{ fontWeight: 700 }}>Self evaluation</Typography>
            <Typography color="text.secondary">
              {objective.selfPercent != null ? `${objective.selfPercent}%` : "—"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {objective.selfReport || "No report provided."}
            </Typography>
          </Stack>

          <Divider />
          <Stack spacing={0.75}>
            <Typography sx={{ fontWeight: 700 }}>Manager evaluation</Typography>
            {objective.managerPercent != null ? (
              <>
                <Typography color="text.secondary">{objective.managerPercent}%</Typography>
                <Typography variant="body2" color="text.secondary">
                  {objective.managerComment || "No comment."}
                </Typography>
              </>
            ) : (
              <Badge tone="gray" label="Pending" />
            )}
          </Stack>

          {objective.keyResults.length > 0 && (
            <>
              <Divider />
              <Stack spacing={0.75}>
                <Typography sx={{ fontWeight: 700 }}>Key Results</Typography>
                <KeyResultList keyResults={objective.keyResults} showManagerScore />
              </Stack>
            </>
          )}

          {objective.evidence.length > 0 && (
            <>
              <Divider />
              <Stack spacing={1}>
                <Typography sx={{ fontWeight: 700 }}>Evidence</Typography>
                <Typography variant="body2" color="text.secondary">
                  Auto-collected from GitHub · Backlog · Slack
                </Typography>
                <Stack spacing={1}>
                  {objective.evidence.map((e, i) => (
                    <Stack key={`${e.src}-${i}`} direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <CheckIcon fontSize="small" sx={{ color: "success.main", flexShrink: 0 }} />
                      <Typography sx={{ flex: 1 }}>{e.text}</Typography>
                      <Tag>{e.src}</Tag>
                    </Stack>
                  ))}
                </Stack>
              </Stack>
            </>
          )}
        </Stack>
      )}
    </AppDialog>
  );
}

export default ObjectiveDetailDialog;
