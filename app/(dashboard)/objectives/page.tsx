"use client";

import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { ObjectiveAssessmentCard } from "@/app/components/objectives/objective-assessment-card";
import { CreateObjectiveDialog } from "@/app/components/objectives/create-objective-dialog";
import { KeyResultsDialog } from "@/app/components/objectives/key-results-dialog";
import { SectionCard } from "@/app/components/ui/section-card";
import { PeriodSelector } from "@/app/components/ui/period-selector";
import { PageStack, SectionHeading, EmptyStateText } from "@/lib/theme/components";
import { objectivesByOwner, objectivesByCategory, countByCategory } from "@/lib/data/selectors";
import { LIMITS } from "@/lib/data/objectives";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import type { Objective } from "@/lib/types";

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
    setKeyResultCurrent,
    setKeyResults,
  } = useObjectivesSession();

  const [viewedPeriod, setViewedPeriod] = useState(period);
  const [createOpen, setCreateOpen] = useState(false);
  const [editKrObjective, setEditKrObjective] = useState<Objective | null>(null);

  const isCurrent = viewedPeriod === period;
  const mine = objectivesByOwner(objectives, currentUser.name, viewedPeriod);
  const org = objectivesByCategory(mine, "organization");
  const personal = objectivesByCategory(mine, "personal");
  const currentPeriodCount = objectivesByOwner(objectives, currentUser.name, period).length;
  const personalCount = countByCategory(objectives, currentUser.name, period, "personal");
  const personalCapped = personalCount >= LIMITS.personal;

  const missionKey = `${viewedPeriod}|${currentUser.name}`;
  const mission = missionStatements[missionKey] ?? "";

  const renderSection = (title: string, sub: string, items: Objective[], emptyMessage: string) => (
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
          <ObjectiveAssessmentCard
            key={o.id}
            objective={o}
            currentPeriod={period}
            onSaveSelf={setSelfAssessment}
            onChangeKeyResultCurrent={setKeyResultCurrent}
            onEditKeyResults={setEditKrObjective}
          />
        ))
      )}
    </Stack>
  );

  return (
    <PageStack spacing={2.5}>
      <PeriodSelector
        periods={periods}
        current={period}
        value={viewedPeriod}
        onChange={setViewedPeriod}
        canStartNew
        onStartNew={startNewPeriod}
        startNewDisabledReason={
          currentPeriodCount === 0 ? "Add at least one objective to the current half-year first" : undefined
        }
      />

      {!isCurrent && (
        <Typography variant="body2" color="text.secondary">
          🔒 {viewedPeriod} is a closed half-year — read-only history.
        </Typography>
      )}

      <SectionCard title="Mission Statement" hint={`${viewedPeriod} · one sentence`}>
        {isCurrent ? (
          <TextField
            fullWidth
            multiline
            minRows={2}
            placeholder="Describe your focus for the coming half year…"
            value={mission}
            onChange={(e) => setMissionStatement(viewedPeriod, currentUser.name, e.target.value)}
          />
        ) : (
          <Typography color="text.secondary">{mission || "—"}</Typography>
        )}
      </SectionCard>

      {renderSection(
        "Organization Objectives",
        `${org.length} of ${LIMITS.organization} · assigned by your leader`,
        org,
        "No organization objectives assigned yet",
      )}

      <Stack spacing={1.5}>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "space-between" }}>
          <Stack spacing={0.25}>
            <SectionHeading>Personal Objectives</SectionHeading>
            <Typography variant="body2" color="text.secondary">
              {personal.length} of {LIMITS.personal} · set by you
            </Typography>
          </Stack>
          {isCurrent && (
            <Button variant="contained" onClick={() => setCreateOpen(true)} disabled={personalCapped}>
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
            <ObjectiveAssessmentCard
              key={o.id}
              objective={o}
              currentPeriod={period}
              onSaveSelf={setSelfAssessment}
              onChangeKeyResultCurrent={setKeyResultCurrent}
              onEditKeyResults={setEditKrObjective}
            />
          ))
        )}
      </Stack>

      <CreateObjectiveDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={(input) => addPersonalObjective(currentUser.name, currentUser.initials, input)}
      />

      <KeyResultsDialog
        objective={editKrObjective}
        onClose={() => setEditKrObjective(null)}
        onSave={setKeyResults}
      />
    </PageStack>
  );
}
