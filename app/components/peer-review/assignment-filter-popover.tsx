"use client";

import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { CURRENT_CYCLE } from "@/lib/data/projects";
import type { AssignmentFilterDraft } from "./assignment-filters";
import type { EvalCycle } from "@/lib/types";

export type AssignmentFilterPopoverProps = {
  open: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  cycles: EvalCycle[];
  draft: AssignmentFilterDraft;
  onDraftChange: (patch: Partial<AssignmentFilterDraft>) => void;
  projectOptions: string[];
  subjectOptions: string[];
  onClear: () => void;
  onApply: () => void;
};

/**
 * The "⚙ Filters" popover for the leader Assignments grid — Evaluation
 * Cycle, Project, Employee, and Status all edit a local draft; only
 * "Update Results" commits it (deferred apply). Port of prototype
 * `asgFilterPanel`.
 */
export function AssignmentFilterPopover({
  open,
  anchorEl,
  onClose,
  cycles,
  draft,
  onDraftChange,
  projectOptions,
  subjectOptions,
  onClear,
  onApply,
}: AssignmentFilterPopoverProps) {
  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Stack spacing={1.5} sx={{ p: 2, minWidth: 260 }}>
        <TextField
          select
          size="small"
          label="Evaluation Cycle"
          value={draft.cycleId}
          onChange={(event) => onDraftChange({ cycleId: event.target.value })}
        >
          {cycles.map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.label}
              {c.id === CURRENT_CYCLE ? " · current" : ""}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          label="Project"
          value={draft.project}
          onChange={(event) => onDraftChange({ project: event.target.value })}
        >
          <MenuItem value="all">All projects</MenuItem>
          {projectOptions.map((p) => (
            <MenuItem key={p} value={p}>
              {p}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          label="Employee"
          value={draft.subject}
          onChange={(event) => onDraftChange({ subject: event.target.value })}
        >
          <MenuItem value="all">All people</MenuItem>
          {subjectOptions.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          label="Status"
          value={draft.status}
          onChange={(event) => onDraftChange({ status: event.target.value as AssignmentFilterDraft["status"] })}
        >
          <MenuItem value="all">All statuses</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="overdue">Overdue</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
        </TextField>
        <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end", pt: 0.5 }}>
          <Button size="small" onClick={onClear}>
            Clear
          </Button>
          <Button size="small" variant="contained" onClick={onApply}>
            Update Results
          </Button>
        </Stack>
      </Stack>
    </Popover>
  );
}

export default AssignmentFilterPopover;
