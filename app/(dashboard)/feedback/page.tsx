"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MemberObjectives } from "@/app/components/feedback/member-objectives";
import { FeedbackEditor } from "@/app/components/feedback/feedback-editor";
import { ScheduleCard } from "@/app/components/feedback/schedule-card";
import { CreateOrgObjectiveDialog } from "@/app/components/feedback/create-org-objective-dialog";
import { MemberPickerDialog } from "@/app/components/feedback/member-picker-dialog";
import { EvalStartCard, MemberEvalBadge } from "@/app/components/feedback/eval-start-card";
import { ObjectiveDetailDialog } from "@/app/components/objectives/objective-detail-dialog";
import { PersonCell } from "@/app/components/ui/person-cell";
import { SectionCard } from "@/app/components/ui/section-card";
import { Tag } from "@/app/components/ui/tag";
import { useToast } from "@/app/components/ui/app-dialog";
import { useRole } from "@/app/providers/role-provider";
import { useCurrentUser } from "@/lib/hooks/use-current-user";
import { useFeedbackSession } from "@/app/providers/feedback-session-provider";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import { employeesAssignedTo, objectivesByOwner } from "@/lib/data/selectors";
import { GOOGLE_CAL } from "@/lib/data/evaluations";
import { fmtDateTime } from "@/lib/format";
import { PageStack, SectionHeading, EmptyStateText } from "@/lib/theme/components";

/**
 * "Feedback" — leader evaluates the employees assigned to them (Admin ▸
 * Users → Assign Evaluator), one at a time: pick a member from the
 * Slack-style picker, review AI insights, then reveal the editable
 * per-objective evaluation via "Start Evaluation". Leader-only: an employee
 * landing here (direct nav) is redirected to "My Feedback". Port of
 * prototype `Views.feedback` / `feedbackView`.
 */
export default function FeedbackPage() {
  const { role, hydrated } = useRole();
  const router = useRouter();
  const { showToast, toastElement } = useToast();
  const currentUser = useCurrentUser();

  const { scheduled, googleConnected, addScheduled, removeScheduled, toggleGoogleConnected } =
    useFeedbackSession();
  const { objectives, period, setManagerEvaluation, setManagerScores, addOrganizationObjective } =
    useObjectivesSession();

  const assigned = employeesAssignedTo(currentUser.name);

  const [subjectName, setSubjectName] = useState<string | null>(assigned[0]?.name ?? null);
  const [insightsShown, setInsightsShown] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedObjectiveId, setSelectedObjectiveId] = useState<number | null>(null);
  const [addOrgOpen, setAddOrgOpen] = useState(false);

  // Page-level leader guard (belt-and-suspenders alongside AppShell's route
  // guard). Redirect is a side effect, not a render-time call — avoids
  // navigating during render — and renders nothing while role !== "leader".
  // Held until role hydration resolves so a leader's persisted role isn't
  // raced by the default "employee" role on a hard refresh.
  useEffect(() => {
    if (hydrated && role !== "leader") {
      router.replace("/objectives");
    }
  }, [hydrated, role, router]);

  if (!hydrated || role !== "leader") {
    return null;
  }

  // The employee in focus, defaulting to the first assigned employee — falls
  // back safely if `subjectName` doesn't match any assigned employee.
  const subject = assigned.find((e) => e.name === subjectName) ?? assigned[0] ?? null;
  const subjectObjectives = subject ? objectivesByOwner(objectives, subject.name, period) : [];

  const selectMember = (name: string) => {
    setSubjectName(name);
    setInsightsShown(false);
    setEvaluating(false);
  };

  const handleSaveEvaluation = (id: number, input: { managerPercent: number; managerComment: string }) => {
    setManagerEvaluation(id, input);
    showToast(`Evaluation saved for "${subject?.name}".`);
  };

  const handleSaveKeyResultScores = (id: number, scores: number[], managerComment: string) => {
    setManagerScores(id, scores, managerComment);
    showToast(`Evaluation saved for "${subject?.name}".`);
  };

  const handleAddOrgObjective = (input: { title: string; description: string }) => {
    if (!subject) return;
    addOrganizationObjective(subject.name, subject.initials, input);
    showToast(`Organization objective added for ${subject.name}.`);
  };

  const handleSchedule = ({
    subject: subjectName2,
    date,
    time,
    notes,
  }: {
    subject: string;
    date: string;
    time: string;
    notes: string;
  }) => {
    if (!subjectName2 || !date || !time) {
      showToast("Pick a team member, date, and time.");
      return;
    }
    const member = assigned.find((m) => m.name === subjectName2);
    addScheduled({
      id: Date.now(),
      subject: subjectName2,
      subjectInitials: member ? member.initials : subjectName2.slice(0, 2).toUpperCase(),
      date,
      time,
      durationMin: 30,
      notes,
    });
    showToast(`Feedback scheduled for ${subjectName2} on ${fmtDateTime(date, time)}.`);
  };

  const handleRemove = (id: number) => {
    removeScheduled(id);
  };

  return (
    <PageStack spacing={2}>
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap" }}
      >
        <Stack spacing={0.25}>
          <SectionHeading>Feedback</SectionHeading>
          <Typography variant="body2" color="text.secondary">
            Evaluate the employees assigned to you · {period}
          </Typography>
        </Stack>
        <Button variant="contained" onClick={() => setPickerOpen(true)}>
          👥 Assigned Employees ({assigned.length})
        </Button>
      </Stack>

      {subject ? (
        <>
          <SectionCard>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <PersonCell name={subject.name} sub={subject.role} />
                {subject.obsRole === "leader" && <Tag>Leader</Tag>}
              </Stack>
              <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                <MemberEvalBadge objectives={subjectObjectives} />
                <Button size="small" variant="outlined" onClick={() => setPickerOpen(true)}>
                  Switch employee
                </Button>
              </Stack>
            </Stack>
          </SectionCard>

          <Stack spacing={2}>
            <FeedbackEditor
              subjectName={subject.name}
              objectives={objectives}
              period={period}
              insightsShown={insightsShown}
              onGenerateInsights={() => setInsightsShown(true)}
            />

            {evaluating ? (
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "flex-end" }}>
                  <MemberEvalBadge objectives={subjectObjectives} />
                  <Button size="small" variant="outlined" onClick={() => setEvaluating(false)}>
                    ✓ Done
                  </Button>
                </Stack>
                <MemberObjectives
                  subjectName={subject.name}
                  objectives={subjectObjectives}
                  onSelectObjective={setSelectedObjectiveId}
                  onSaveEvaluation={handleSaveEvaluation}
                  onSaveKeyResultScores={handleSaveKeyResultScores}
                  onAddOrganizationObjective={() => setAddOrgOpen(true)}
                />
              </Stack>
            ) : (
              <EvalStartCard subject={subject} objectives={subjectObjectives} onStart={() => setEvaluating(true)} />
            )}
          </Stack>

          <ScheduleCard
            team={assigned}
            scheduled={scheduled}
            googleAccount={GOOGLE_CAL.account}
            googleConnected={googleConnected}
            onToggleGoogle={toggleGoogleConnected}
            onSchedule={handleSchedule}
            onRemove={handleRemove}
          />
        </>
      ) : (
        <SectionCard>
          <EmptyStateText sx={{ pb: 0.5 }}>No employees are assigned to you yet.</EmptyStateText>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", pb: 3 }}>
            An admin assigns evaluators in Admin ▸ Users → Assign Evaluator.
          </Typography>
        </SectionCard>
      )}

      <MemberPickerDialog
        open={pickerOpen}
        employees={assigned}
        objectives={objectives}
        period={period}
        onClose={() => setPickerOpen(false)}
        onSelect={selectMember}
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
