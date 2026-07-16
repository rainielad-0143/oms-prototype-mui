"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { TeamList } from "@/app/components/feedback/team-list";
import { MemberObjectives } from "@/app/components/feedback/member-objectives";
import { FeedbackEditor } from "@/app/components/feedback/feedback-editor";
import { ScheduleCard } from "@/app/components/feedback/schedule-card";
import { CreateOrgObjectiveDialog } from "@/app/components/feedback/create-org-objective-dialog";
import { ObjectiveDetailDialog } from "@/app/components/objectives/objective-detail-dialog";
import { useToast } from "@/app/components/ui/app-dialog";
import { useRole } from "@/app/providers/role-provider";
import { useFeedbackSession } from "@/app/providers/feedback-session-provider";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import { objectivesByOwner } from "@/lib/data/selectors";
import { GOOGLE_CAL, TEAM_ROSTER } from "@/lib/data/evaluations";
import { fmtDateTime } from "@/lib/format";
import { PageStack } from "@/lib/theme/components";

/**
 * "Feedback" — leader gives per-objective evaluations to their team.
 * Leader-only: an employee landing here (direct nav) is redirected to
 * "My Feedback". Port of prototype `Views.feedback` / `teamView`.
 */
export default function FeedbackPage() {
  const { role, hydrated } = useRole();
  const router = useRouter();
  const { showToast, toastElement } = useToast();

  const { scheduled, googleConnected, addScheduled, removeScheduled, toggleGoogleConnected } =
    useFeedbackSession();
  const { objectives, period, setManagerEvaluation, addOrganizationObjective } = useObjectivesSession();

  const [subjectIdx, setSubjectIdx] = useState(0);
  const [insightsShown, setInsightsShown] = useState(false);
  const [selectedObjectiveId, setSelectedObjectiveId] = useState<number | null>(null);
  const [addOrgOpen, setAddOrgOpen] = useState(false);

  // Page-level leader guard (belt-and-suspenders alongside AppShell's route
  // guard). Redirect is a side effect, not a render-time call — avoids
  // navigating during render — and renders nothing while role !== "leader".
  // Held until role hydration resolves so a leader's persisted role isn't
  // raced by the default "employee" role on a hard refresh.
  useEffect(() => {
    if (hydrated && role !== "leader") {
      router.replace("/my-feedback");
    }
  }, [hydrated, role, router]);

  if (!hydrated || role !== "leader") {
    return null;
  }

  const counts = Object.fromEntries(
    TEAM_ROSTER.map((m) => {
      const memberObjectives = objectivesByOwner(objectives, m.name, period);
      return [m.name, { evaluated: memberObjectives.filter((o) => o.managerPercent != null).length, total: memberObjectives.length }];
    }),
  );

  const subject = TEAM_ROSTER[subjectIdx];
  const subjectObjectives = subject ? objectivesByOwner(objectives, subject.name, period) : [];

  const selectSubject = (idx: number) => {
    setSubjectIdx(idx);
    setInsightsShown(false);
  };

  const handleSaveEvaluation = (id: number, input: { managerPercent: number; managerComment: string }) => {
    setManagerEvaluation(id, input);
    showToast(`Evaluation saved for "${subject?.name}".`);
  };

  const handleAddOrgObjective = (input: { title: string; description: string }) => {
    if (!subject) return;
    addOrganizationObjective(subject.name, subject.initials, input);
    showToast(`Organization objective added for ${subject.name}.`);
  };

  const handleSchedule = ({
    subject: subjectName,
    date,
    time,
    notes,
  }: {
    subject: string;
    date: string;
    time: string;
    notes: string;
  }) => {
    if (!subjectName || !date || !time) {
      showToast("Pick a team member, date, and time.");
      return;
    }
    const member = TEAM_ROSTER.find((m) => m.name === subjectName);
    addScheduled({
      id: Date.now(),
      subject: subjectName,
      subjectInitials: member ? member.initials : subjectName.slice(0, 2).toUpperCase(),
      date,
      time,
      durationMin: 30,
      notes,
    });
    showToast(`Feedback scheduled for ${subjectName} on ${fmtDateTime(date, time)}.`);
  };

  const handleRemove = (id: number) => {
    removeScheduled(id);
  };

  return (
    <PageStack spacing={2}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TeamList team={TEAM_ROSTER} counts={counts} selectedIndex={subjectIdx} onSelect={selectSubject} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          {subject ? (
            <Stack spacing={2}>
              <FeedbackEditor
                subjectName={subject.name}
                objectives={objectives}
                period={period}
                insightsShown={insightsShown}
                onGenerateInsights={() => setInsightsShown(true)}
              />
              <MemberObjectives
                subjectName={subject.name}
                objectives={subjectObjectives}
                onSelectObjective={setSelectedObjectiveId}
                onSaveEvaluation={handleSaveEvaluation}
                onAddOrganizationObjective={() => setAddOrgOpen(true)}
              />
            </Stack>
          ) : null}
        </Grid>
      </Grid>

      <ScheduleCard
        team={TEAM_ROSTER}
        scheduled={scheduled}
        googleAccount={GOOGLE_CAL.account}
        googleConnected={googleConnected}
        onToggleGoogle={toggleGoogleConnected}
        onSchedule={handleSchedule}
        onRemove={handleRemove}
      />

      <ObjectiveDetailDialog
        objectiveId={selectedObjectiveId}
        onClose={() => setSelectedObjectiveId(null)}
        objectives={objectives}
      />
      {subject && (
        <CreateOrgObjectiveDialog
          open={addOrgOpen}
          subjectName={subject.name}
          onClose={() => setAddOrgOpen(false)}
          onCreate={handleAddOrgObjective}
        />
      )}

      {toastElement}
    </PageStack>
  );
}
