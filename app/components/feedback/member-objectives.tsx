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
import { krProgress } from "@/lib/data/okr";
import type { KeyResult, Objective } from "@/lib/types";
import { EmptyStateText } from "@/lib/theme/components";

export type MemberObjectivesProps = {
  subjectName: string;
  /** The member's CURRENT-period objectives only — evaluation only applies to the open half-year. */
  objectives: Objective[];
  onSelectObjective: (id: number) => void;
  /** Fallback for objectives with no key results — direct objective-level %. */
  onSaveEvaluation: (id: number, input: { managerPercent: number; managerComment: string }) => void;
  /** Per-KR manager scores (index-aligned with `keyResults`) + comment; rolls up `managerPercent`. */
  onSaveKeyResultScores: (id: number, scores: number[], managerComment: string) => void;
  onAddOrganizationObjective: () => void;
};

/** One key result's leader score input — self progress on the left, `Mgr %` input on the right. */
function KrManagerScoreRow({
  keyResult,
  value,
  onChange,
}: {
  keyResult: KeyResult;
  value: number | "";
  onChange: (value: number | "") => void;
}) {
  const progress = krProgress(keyResult);
  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: "flex-end", justifyContent: "space-between" }}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2">{keyResult.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          Self {keyResult.current}/{keyResult.target} {keyResult.unit} · {progress}%
        </Typography>
      </Box>
      <TextField
        label="Mgr %"
        type="number"
        size="small"
        value={value}
        onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        slotProps={{ htmlInput: { min: 0, max: 100 } }}
        sx={{ width: 100, flexShrink: 0 }}
      />
    </Stack>
  );
}

function EvalRow({
  objective,
  onSelect,
  onSaveEvaluation,
  onSaveKeyResultScores,
}: {
  objective: Objective;
  onSelect: () => void;
  onSaveEvaluation: (input: { managerPercent: number; managerComment: string }) => void;
  onSaveKeyResultScores: (scores: number[], managerComment: string) => void;
}) {
  const evaluated = objective.managerPercent != null;
  const hasKeyResults = objective.keyResults.length > 0;
  const [managerPercent, setManagerPercent] = useState(objective.managerPercent ?? 0);
  const [managerComment, setManagerComment] = useState(objective.managerComment);
  const [krScores, setKrScores] = useState<(number | "")[]>(
    () => objective.keyResults.map((kr) => kr.managerScore ?? ""),
  );
  const [krError, setKrError] = useState("");

  const handleSaveKeyResultScores = () => {
    const scores = krScores.map((s) => (s === "" ? NaN : Number(s)));
    if (scores.some((n) => Number.isNaN(n) || n < 0 || n > 100)) {
      setKrError("Enter a 0–100 score for every key result.");
      return;
    }
    setKrError("");
    onSaveKeyResultScores(scores, managerComment);
  };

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
          📎 Evidence &amp; Measurement
        </Button>
      </Stack>

      {hasKeyResults ? (
        <Stack spacing={1}>
          {objective.keyResults.map((kr, i) => (
            <KrManagerScoreRow
              key={kr.id}
              keyResult={kr}
              value={krScores[i]}
              onChange={(v) => setKrScores((prev) => prev.map((s, idx) => (idx === i ? v : s)))}
            />
          ))}
          <TextField
            label="Comment"
            size="small"
            value={managerComment}
            onChange={(e) => setManagerComment(e.target.value)}
            fullWidth
          />
          {krError && (
            <Typography variant="body2" color="error.main">
              {krError}
            </Typography>
          )}
          <Box>
            <Button size="small" variant="contained" onClick={handleSaveKeyResultScores}>
              {evaluated ? "Update" : "Save"}
            </Button>
          </Box>
        </Stack>
      ) : (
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
              onSaveEvaluation({ managerPercent: Math.max(0, Math.min(100, managerPercent)), managerComment })
            }
          >
            {evaluated ? "Update" : "Save"}
          </Button>
        </Stack>
      )}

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
  onSaveKeyResultScores,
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
        <EmptyStateText>No objectives for {subjectName} yet.</EmptyStateText>
      ) : (
        <Stack>
          {objectives.map((o) => (
            <EvalRow
              key={o.id}
              objective={o}
              onSelect={() => onSelectObjective(o.id)}
              onSaveEvaluation={(input) => onSaveEvaluation(o.id, input)}
              onSaveKeyResultScores={(scores, managerComment) => onSaveKeyResultScores(o.id, scores, managerComment)}
            />
          ))}
        </Stack>
      )}
    </SectionCard>
  );
}

export default MemberObjectives;
