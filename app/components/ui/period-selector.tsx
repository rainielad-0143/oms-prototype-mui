"use client";

import { useState } from "react";
import { Box, Button, IconButton, MenuItem, Stack, TextField, Tooltip, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { nextPeriodLabel } from "@/lib/data/objective-status";

export type PeriodSelectorProps = {
  /** All half-years, newest first. */
  periods: string[];
  /** The currently open half-year (`periods[0]`). */
  current: string;
  /** The period this mount is browsing — independent of any other mount. */
  value: string;
  onChange: (period: string) => void;
  /** Show the "+ New half-year" action at all (hidden on browse-only mounts, e.g. My Feedback). */
  canStartNew?: boolean;
  onStartNew?: (next: string) => void;
  /** Reason shown in a tooltip when "+ New half-year" is disabled (e.g. zero current-period objectives). */
  startNewDisabledReason?: string;
};

/**
 * "Viewing" stepper + select + optional guarded "+ New half-year" action.
 * Controlled: the parent owns `value`, so two independent mounts (My
 * Objectives, My Feedback) can browse history without affecting each other,
 * while both read the same shared `periods`/`current`. Port of prototype
 * `UI.periodSelect`.
 */
export function PeriodSelector({
  periods,
  current,
  value,
  onChange,
  canStartNew = false,
  onStartNew,
  startNewDisabledReason,
}: PeriodSelectorProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const index = periods.indexOf(value);
  const olderDisabled = index === -1 || index >= periods.length - 1;
  const newerDisabled = index <= 0;
  const isLatest = value === current && periods[0] === current;
  const next = nextPeriodLabel(current);
  const startNewDisabled = Boolean(startNewDisabledReason);

  const handleConfirm = () => {
    setConfirmOpen(false);
    onStartNew?.(next);
  };

  return (
    <>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", flexWrap: "wrap", mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Viewing
        </Typography>
        <IconButton
          size="small"
          aria-label="Older period"
          disabled={olderDisabled}
          onClick={() => onChange(periods[index + 1])}
        >
          <ChevronLeftIcon fontSize="small" />
        </IconButton>
        <TextField select size="small" value={value} onChange={(e) => onChange(e.target.value)} sx={{ minWidth: 170 }}>
          {periods.map((p) => (
            <MenuItem key={p} value={p}>
              {p}
              {p === current ? " · current" : ""}
            </MenuItem>
          ))}
        </TextField>
        <IconButton
          size="small"
          aria-label="Newer period"
          disabled={newerDisabled}
          onClick={() => onChange(periods[index - 1])}
        >
          <ChevronRightIcon fontSize="small" />
        </IconButton>
        {canStartNew && isLatest && (
          <>
            {/* Spacer eats the remaining width so the action sits at the row's right edge (matches the prototype). */}
            <Box sx={{ flexGrow: 1 }} />
            <Tooltip title={startNewDisabled ? startNewDisabledReason : ""}>
              <span>
                <Button size="small" variant="outlined" disabled={startNewDisabled} onClick={() => setConfirmOpen(true)}>
                  + New half-year
                </Button>
              </span>
            </Tooltip>
          </>
        )}
      </Stack>

      <AppDialog
        open={confirmOpen}
        title={`Start ${next}?`}
        onClose={() => setConfirmOpen(false)}
        actions={
          <>
            <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleConfirm}>
              Start {next}
            </Button>
          </>
        }
      >
        <Typography color="text.secondary">
          This opens a blank objective template for <strong>{next}</strong> and closes <strong>{current}</strong> — it
          becomes read-only history.
        </Typography>
      </AppDialog>
    </>
  );
}

export default PeriodSelector;
