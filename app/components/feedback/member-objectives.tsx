"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { Tag } from "@/app/components/ui/tag";
import { objectivesByCategory } from "@/lib/data/selectors";
import { LIMITS } from "@/lib/data/objectives";
import type { Objective } from "@/lib/types";

export type MemberObjectivesProps = {
  subjectName: string;
  /** The member's CURRENT-period objectives only — evaluation only applies to the open half-year. */
  objectives: Objective[];
  onSelectObjective: (id: number) => void;
  onSaveEvaluation: (id: number, input: { managerPercent: number; managerComment: string }) => void;
  onAddOrganizationObjective: () => void;
};

function EvalRow({
  objective,
  onSelect,
  onSave,
}: {
  objective: Objective;
  onSelect: () => void;
  onSave: (input: { managerPercent: number; managerComment: string }) => void;
}) {
  const evaluated = objective.managerPercent != null;
  const [managerPercent, setManagerPercent] = useState(objective.managerPercent ?? 0);
  const [managerComment, setManagerComment] = useState(objective.managerComment);

  return (
    <Stack spacing={1} sx={{ py: 1.5, borderBottom: "1px solid", borderColor: "divider" }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography sx={{ fontWeight: 700 }}>{objective.title}</Typography>
            <Tag>{objective.category === "organization" ? "Org" : "Personal"}</Tag>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Self: {objective.selfPercent}% · {objective.selfReport || "no self report"}
          </Typography>
        </Box>
        <Button size="small" onClick={onSelect} sx={{ flexShrink: 0 }}>
          Details
        </Button>
      </Stack>
      <Stack direction="row" spacing={1.25} sx={{ flexWrap: "wrap", alignItems: "flex-end" }}>
        <TextField
          label="Manager %"
          type="number"
          size="small"
          value={managerPercent}
          onChange={(e) => setManagerPercent(Number(e.target.value))}
          slotProps={{ htmlInput: { min: 0, max: 100 } }}
          sx={{ width: 110 }}
        />
        <TextField
          label="Comment"
          size="small"
          value={managerComment}
          onChange={(e) => setManagerComment(e.target.value)}
          sx={{ minWidth: 220, flex: 1 }}
        />
        <Button
          size="small"
          variant="contained"
          onClick={() =>
            onSave({ managerPercent: Math.max(0, Math.min(100, managerPercent)), managerComment })
          }
        >
          {evaluated ? "Update" : "Save"}
        </Button>
      </Stack>
      {evaluated && (
        <Typography variant="body2" color="text.secondary">
          ✓ Evaluated — the member&apos;s self-assessment is locked.
        </Typography>
      )}
    </Stack>
  );
}

/**
 * Selected team member's current-period objectives with inline manager % +
 * comment + Save controls. Saving locks that objective's self-assessment.
 * Port of prototype `memberEvalCard`.
 */
export function MemberObjectives({
  subjectName,
  objectives,
  onSelectObjective,
  onSaveEvaluation,
  onAddOrganizationObjective,
}: MemberObjectivesProps) {
  const org = objectivesByCategory(objectives, "organization");
  const personal = objectivesByCategory(objectives, "personal");
  const orgCapped = org.length >= LIMITS.organization;

  return (
    <SectionCard
      title={`Objectives — ${subjectName}`}
      hint={objectives[0]?.period}
      action={
        <Button size="small" variant="outlined" onClick={onAddOrganizationObjective} disabled={orgCapped}>
          + Organization Objective
        </Button>
      }
    >
      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
        Organization {org.length}/{LIMITS.organization} · Personal {personal.length}/{LIMITS.personal}. Enter your
        evaluation per objective.
      </Typography>
      {objectives.length === 0 ? (
        <Typography sx={{ color: "text.secondary", textAlign: "center", py: 3 }}>
          No objectives for {subjectName} yet.
        </Typography>
      ) : (
        <Stack>
          {objectives.map((o) => (
            <EvalRow
              key={o.id}
              objective={o}
              onSelect={() => onSelectObjective(o.id)}
              onSave={(input) => onSaveEvaluation(o.id, input)}
            />
          ))}
        </Stack>
      )}
    </SectionCard>
  );
}

export default MemberObjectives;
