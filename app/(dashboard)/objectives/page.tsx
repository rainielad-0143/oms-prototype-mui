"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import EditIcon from "@mui/icons-material/Edit";
import { ObjectiveAssessmentCard } from "@/app/components/objectives/objective-assessment-card";
import { CreateObjectiveDialog } from "@/app/components/objectives/create-objective-dialog";
import { KeyResultsDialog } from "@/app/components/objectives/key-results-dialog";
import { ArchivedObjectiveRow } from "@/app/components/objectives/archived-objective-row";
import { SectionCard } from "@/app/components/ui/section-card";
import { PeriodSelector } from "@/app/components/ui/period-selector";

import {
  PageStack,
  SectionHeading,
  EmptyStateText,
} from "@/lib/theme/components";
import {
  objectivesByOwner,
  objectivesByCategory,
  countByCategory,
} from "@/lib/data/selectors";
import { LIMITS } from "@/lib/data/objectives";
import { objAchieved, pctStatus } from "@/lib/data/objective-status";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import type { Objective } from "@/lib/types";
import ScoreCard from "@/app/components/objectives/final-score-card";

/**
 * "My Objectives" — personal for both roles; each user sees only their own
 * objectives, split into Organization (manager-assigned, max 3) and Personal
 * (self-added, max 5) sections. Each objective is a card with an inline Self
 * assessment (editable while current + unlocked) beside the Manager
 * evaluation. Port of prototype `Views.objectives(role)`.
 */
export default function ObjectivesPage() {
  const currentUser = useCurrentUser();
  const {
    objectives,
    period,
    periods,
    missionStatements,
    addPersonalObjective,
    setSelfAssessment,
    setMissionStatement,
    startNewPeriod,
    archiveObjective,
    restoreObjective,
    setKeyResultCurrent,
    setKeyResults,
    addProof,
    removeProof,
    toggleEvidenceCurated,
    removeEvidence,
    attachEvidence,
    setEvidenceRequirements,
  } = useObjectivesSession();

  const [viewedPeriod, setViewedPeriod] = useState(period);
  const [createOpen, setCreateOpen] = useState(false);
  const [editKrObjective, setEditKrObjective] = useState<Objective | null>(
    null,
  );
  const [editingMission, setEditingMission] = useState(false);
  const [missionDraft, setMissionDraft] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  // Progressive disclosure: objective cards start collapsed; ids here are open.
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  const toggleExpanded = (id: number) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const handleChangePeriod = (next: string) => {
    setEditingMission(false);
    setViewedPeriod(next);
  };

  const isCurrent = viewedPeriod === period;
  // `objectivesByOwner` excludes archived objectives (mirrors prototype `mine`);
  // the Archived section below reads the raw array to surface them separately.
  const mine = objectivesByOwner(objectives, currentUser.name, viewedPeriod);
  const archivedMine = objectives.filter(
    (o) =>
      o.owner === currentUser.name && o.period === viewedPeriod && o.archived,
  );
  const org = objectivesByCategory(mine, "organization");
  const personal = objectivesByCategory(mine, "personal");
  // Final Overall Score: simple average of per-objective achievement (mirrors
  // prototype `overallScoreCard`). Achievement/status are always derived.
  const overallScore = mine.length
    ? Math.round(mine.reduce((sum, o) => sum + objAchieved(o), 0) / mine.length)
    : 0;
  const overallStatus = pctStatus(overallScore);
  const currentPeriodCount = objectivesByOwner(
    objectives,
    currentUser.name,
    period,
  ).length;
  const personalCount = countByCategory(
    objectives,
    currentUser.name,
    period,
    "personal",
  );
  const personalCapped = personalCount >= LIMITS.personal;

  const missionKey = `${viewedPeriod}|${currentUser.name}`;
  const mission = missionStatements[missionKey] ?? "";

  const renderSection = (
    title: string,
    sub: string,
    items: Objective[],
    emptyMessage: string,
  ) => (
    <Stack spacing={1.5}>
      <Stack spacing={0.25}>
        <SectionHeading>{title}</SectionHeading>
        <Typography variant="body2" color="text.secondary">
          {sub}
        </Typography>
      </Stack>
      {items.length === 0 ? (
        <SectionCard>
          <EmptyStateText>{emptyMessage}</EmptyStateText>
        </SectionCard>
      ) : (
        items.map((o) => (
          <Box key={o.id} id={`objective-${o.id}`} sx={{ scrollMarginTop: 16 }}>
            <ObjectiveAssessmentCard
              objective={o}
              currentPeriod={period}
              expanded={expandedIds.has(o.id)}
              onToggleExpanded={() => toggleExpanded(o.id)}
              onSaveSelf={setSelfAssessment}
              onChangeKeyResultCurrent={setKeyResultCurrent}
              onEditKeyResults={setEditKrObjective}
              onAddProof={addProof}
              onRemoveProof={removeProof}
              onToggleEvidenceCurated={toggleEvidenceCurated}
              onRemoveEvidence={removeEvidence}
              onAttachEvidence={attachEvidence}
              onEditEvidenceRequirements={setEvidenceRequirements}
              onArchive={archiveObjective}
            />
          </Box>
        ))
      )}
    </Stack>
  );

  const startEditMission = () => {
    setMissionDraft(mission);
    setEditingMission(true);
  };
  const saveMission = () => {
    setMissionStatement(viewedPeriod, currentUser.name, missionDraft.trim());
    setEditingMission(false);
  };
  const cancelEditMission = () => setEditingMission(false);

  return (
    <PageStack spacing={2.5}>
      <PeriodSelector
        periods={periods}
        current={period}
        value={viewedPeriod}
        onChange={handleChangePeriod}
        canStartNew
        onStartNew={startNewPeriod}
        startNewDisabledReason={
          currentPeriodCount === 0
            ? "Add at least one objective to the current half-year first"
            : undefined
        }
      />

      {!isCurrent && (
        <Typography variant="body2" color="text.secondary">
          🔒 {viewedPeriod} is a closed half-year — read-only history.
        </Typography>
      )}

      {(isCurrent || mine.length > 0) && (
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          sx={{ alignItems: "stretch" }}
        >
          {mine.length > 0 && (
            <Box
              sx={{
                flex: { md: 1 },
                minWidth: 0,
                display: "flex",
                "& > *": { flex: 1 },
              }}
            >
              <ScoreCard
                title="Final Overall Score"
                subtitle="Average achievement across your objectives this half-year."
                score={overallScore}
                status={overallStatus}
                count={mine.length}
              />
            </Box>
          )}
        </Stack>
      )}

      <SectionCard
        title="Mission Statement"
        action={`${viewedPeriod} · one sentence`}
      >
        {isCurrent && editingMission ? (
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <TextField
              fullWidth
              placeholder="Describe your focus for the coming half year…"
              value={missionDraft}
              onChange={(e) => setMissionDraft(e.target.value)}
              autoFocus
            />
            <Button variant="contained" size="small" onClick={saveMission}>
              Save
            </Button>
            <Button size="small" onClick={cancelEditMission}>
              Cancel
            </Button>
          </Stack>
        ) : (
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Typography color="text.secondary" sx={{ flex: 1 }}>
              {mission || "—"}
            </Typography>
            {isCurrent && (
              <Button
                size="small"
                startIcon={<EditIcon />}
                onClick={startEditMission}
              >
                Edit
              </Button>
            )}
          </Stack>
        )}
      </SectionCard>

      {renderSection(
        "Organization Objectives",
        `${org.length} of ${LIMITS.organization} · assigned by your leader`,
        org,
        "No organization objectives assigned yet",
      )}

      <Stack spacing={1.5}>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            rowGap: 1,
          }}
        >
          <Stack spacing={0.25}>
            <SectionHeading>Personal Objectives</SectionHeading>
            <Typography variant="body2" color="text.secondary">
              {personal.length} of {LIMITS.personal} · set by you
            </Typography>
          </Stack>
          {isCurrent && (
            <Button
              variant="contained"
              onClick={() => setCreateOpen(true)}
              disabled={personalCapped}
              sx={{ flexShrink: 0 }}
            >
              + Add Personal Objective
            </Button>
          )}
        </Stack>
        {personal.length === 0 ? (
          <SectionCard>
            <EmptyStateText>No personal objectives yet</EmptyStateText>
          </SectionCard>
        ) : (
          personal.map((o) => (
            <Box
              key={o.id}
              id={`objective-${o.id}`}
              sx={{ scrollMarginTop: 16 }}
            >
              <ObjectiveAssessmentCard
                objective={o}
                currentPeriod={period}
                expanded={expandedIds.has(o.id)}
                onToggleExpanded={() => toggleExpanded(o.id)}
                onSaveSelf={setSelfAssessment}
                onChangeKeyResultCurrent={setKeyResultCurrent}
                onEditKeyResults={setEditKrObjective}
                onAddProof={addProof}
                onRemoveProof={removeProof}
                onArchive={archiveObjective}
              />
            </Box>
          ))
        )}
      </Stack>

      {archivedMine.length > 0 && (
        <Stack spacing={1.5}>
          <Button
            size="small"
            onClick={() => setShowArchived((v) => !v)}
            sx={{ alignSelf: "flex-start" }}
          >
            {showArchived ? "▾" : "▸"} Archived ({archivedMine.length})
          </Button>
          {showArchived && (
            <Stack spacing={1}>
              {archivedMine.map((o) => (
                <ArchivedObjectiveRow
                  key={o.id}
                  objective={o}
                  onRestore={restoreObjective}
                />
              ))}
            </Stack>
          )}
        </Stack>
      )}

      <CreateObjectiveDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        period={period}
        usedCount={personalCount}
        limit={LIMITS.personal}
        onCreate={(input) =>
          addPersonalObjective(currentUser.name, currentUser.initials, input)
        }
      />

      <KeyResultsDialog
        objective={editKrObjective}
        onClose={() => setEditKrObjective(null)}
        onSave={setKeyResults}
      />
    </PageStack>
  );
}
