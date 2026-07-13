"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { TeamList } from "@/app/components/feedback/team-list";
import { MemberObjectives } from "@/app/components/feedback/member-objectives";
import { FeedbackEditor } from "@/app/components/feedback/feedback-editor";
import { ScheduleCard } from "@/app/components/feedback/schedule-card";
import { ObjectiveDetailDialog } from "@/app/components/objectives/objective-detail-dialog";
import { useToast } from "@/app/components/ui/app-dialog";
import { useRole } from "@/app/providers/role-provider";
import { useFeedbackSession } from "@/app/providers/feedback-session-provider";
import { getObjectivesByOwner } from "@/lib/data/selectors";
import { GOOGLE_CAL, TEAM_EVALUATIONS } from "@/lib/data/evaluations";
import { fmtDateTime } from "@/lib/format";

/**
 * "Feedback" — leader gives/finalizes feedback for their team. Leader-only:
 * an employee landing here (direct nav) is redirected to "My Feedback".
 * Owns all giving-feedback state in-memory (session only, prototype parity).
 * Port of prototype `Views.feedback` / `teamView` / `ReviewState`.
 */
export default function FeedbackPage() {
  const { role, hydrated } = useRole();
  const router = useRouter();
  const { showToast, toastElement } = useToast();

  const {
    team,
    scheduled,
    googleConnected,
    finalizeMember,
    addScheduled,
    removeScheduled,
    toggleGoogleConnected,
  } = useFeedbackSession();

  const [subjectIdx, setSubjectIdx] = useState(0);
  const [insightsShown, setInsightsShown] = useState(false);
  const [overrideScore, setOverrideScore] = useState(
    () => (TEAM_EVALUATIONS[0]?.score != null ? String(TEAM_EVALUATIONS[0].score) : ""),
  );
  const [feedbackText, setFeedbackText] = useState("");
  const [selectedObjectiveId, setSelectedObjectiveId] = useState<number | null>(null);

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

  const subject = team[subjectIdx];
  const subjectObjectives = subject ? getObjectivesByOwner(subject.name) : [];

  const selectSubject = (idx: number) => {
    setSubjectIdx(idx);
    setInsightsShown(false);
    setFeedbackText("");
    const member = team[idx];
    setOverrideScore(member?.score != null ? String(member.score) : "");
  };

  const handleFinalize = () => {
    const score = Number(overrideScore);
    if (overrideScore === "" || Number.isNaN(score) || score < 0 || score > 100) {
      showToast("Enter a final score (0–100) before finalizing.");
      return;
    }
    if (!feedbackText.trim()) {
      showToast("Write your feedback before finalizing — AI insights don't replace your words.");
      return;
    }
    finalizeMember(subjectIdx, score);
    showToast(`Feedback finalized for ${subject.name} · final score ${score}`);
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
    const member = team.find((m) => m.name === subjectName);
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
    <Stack spacing={2}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TeamList team={team} selectedIndex={subjectIdx} onSelect={selectSubject} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          {subject ? (
            <Stack spacing={2}>
              <MemberObjectives
                subjectName={subject.name}
                objectives={subjectObjectives}
                onSelectObjective={setSelectedObjectiveId}
              />
              <FeedbackEditor
                subjectName={subject.name}
                insightsShown={insightsShown}
                onGenerateInsights={() => setInsightsShown(true)}
                overrideScore={overrideScore}
                onOverrideScoreChange={setOverrideScore}
                feedbackText={feedbackText}
                onFeedbackTextChange={setFeedbackText}
                onFinalize={handleFinalize}
              />
            </Stack>
          ) : null}
        </Grid>
      </Grid>

      <ScheduleCard
        team={team}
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
      />

      {toastElement}
    </Stack>
  );
}
