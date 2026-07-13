"use client";

import { useState } from "react";
import {
  Button,
  Chip,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { PersonCell } from "@/app/components/ui/person-cell";
import { SectionCard } from "@/app/components/ui/section-card";
import { fmtDateTime, googleCalUrl } from "@/lib/format";
import type { ScheduledEval, TeamEvaluation } from "@/lib/types";

export type ScheduleCardProps = {
  team: TeamEvaluation[];
  scheduled: ScheduledEval[];
  googleAccount: string;
  googleConnected: boolean;
  onToggleGoogle: () => void;
  onSchedule: (input: { subject: string; date: string; time: string; notes: string }) => void;
  onRemove: (id: number) => void;
};

const DEFAULT_DATE = "2026-07-20";
const DEFAULT_TIME = "10:00";

/**
 * "Scheduled Feedback" — Google Calendar connect toggle, add-session form,
 * and the list of scheduled sessions with a real "Add to Google Calendar"
 * link + Remove. Port of prototype `scheduleCard` / `scheduleEval`.
 */
export function ScheduleCard({
  team,
  scheduled,
  googleAccount,
  googleConnected,
  onToggleGoogle,
  onSchedule,
  onRemove,
}: ScheduleCardProps) {
  const [subject, setSubject] = useState(team[0]?.name ?? "");
  const [date, setDate] = useState(DEFAULT_DATE);
  const [time, setTime] = useState(DEFAULT_TIME);
  const [notes, setNotes] = useState("");

  const handleSchedule = () => {
    onSchedule({ subject, date, time, notes: notes || "Q3 performance feedback" });
    setNotes("");
  };

  return (
    <SectionCard
      title="Scheduled Feedback"
      action={
        googleConnected ? (
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Chip
              size="small"
              label={`Google · ${googleAccount}`}
              sx={{
                fontWeight: 600,
                fontSize: 12,
                bgcolor: (theme) => theme.palette.success.light,
                color: (theme) => theme.palette.success.dark,
              }}
            />
            <Button size="small" variant="outlined" onClick={onToggleGoogle}>
              Disconnect
            </Button>
          </Stack>
        ) : (
          <Button size="small" variant="outlined" onClick={onToggleGoogle}>
            Connect Google Calendar
          </Button>
        )
      }
    >
      <Stack
        direction="row"
        spacing={1.25}
        sx={{ flexWrap: "wrap", alignItems: "flex-end", mb: 2 }}
      >
        <TextField
          select
          label="Team member"
          size="small"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          sx={{ minWidth: 170, flex: 1 }}
        >
          {team.map((m) => (
            <MenuItem key={m.name} value={m.name}>
              {m.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Date"
          type="date"
          size="small"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="Time"
          type="time"
          size="small"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="Notes"
          size="small"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Q3 performance feedback"
          sx={{ minWidth: 170, flex: 1 }}
        />
        <Button variant="contained" onClick={handleSchedule} disabled={!subject || !date || !time}>
          Schedule
        </Button>
      </Stack>

      {scheduled.length === 0 ? (
        <Typography sx={{ color: "text.secondary", textAlign: "center", py: 3 }}>
          No feedback sessions scheduled.
        </Typography>
      ) : (
        <Stack>
          {scheduled.map((s, i) => (
            <Stack
              key={s.id}
              direction="row"
              spacing={2}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                py: 1.375,
                borderBottom: i < scheduled.length - 1 ? "1px solid" : "none",
                borderColor: "divider",
              }}
            >
              <PersonCell name={s.subject} sub={`${fmtDateTime(s.date, s.time)} · ${s.durationMin}m`} />
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexShrink: 0 }}>
                <Button
                  size="small"
                  component="a"
                  href={googleCalUrl(
                    `Performance Feedback · ${s.subject}`,
                    s.date,
                    s.time,
                    s.durationMin,
                    s.notes,
                    googleAccount,
                  )}
                  target="_blank"
                  rel="noopener"
                >
                  📅 Add to Google Calendar
                </Button>
                <Button size="small" color="error" onClick={() => onRemove(s.id)}>
                  Remove
                </Button>
              </Stack>
            </Stack>
          ))}
        </Stack>
      )}
    </SectionCard>
  );
}

export default ScheduleCard;
