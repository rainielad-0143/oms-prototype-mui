"use client";

import type { MouseEvent } from "react";
import { useState } from "react";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { CURRENT_CYCLE } from "@/lib/data/projects";
import { AssignmentFilterPopover } from "./assignment-filter-popover";
import { STATUS_LABEL } from "./assignment-status";
import type { AssignmentFilterDraft, AssignmentFilters } from "./assignment-filters";
import type { EvalCycle } from "@/lib/types";

export type AssignmentFilterBarProps = {
  /** Live search over employee/reviewer name — applies immediately, no draft. */
  search: string;
  onSearchChange: (value: string) => void;
  filters: AssignmentFilters;
  cycleId: string;
  cycles: EvalCycle[];
  projectOptions: string[];
  subjectOptions: string[];
  /** Commits a draft (from "Update Results" or a chip removal) as the new filters + cycle. */
  onApply: (filters: AssignmentFilters, cycleId: string) => void;
  /** Resets committed filters + search to defaults (cycle untouched). */
  onClear: () => void;
};

/**
 * Search + "Filtered by" chips + the "⚙ Filters" popover trigger for the
 * leader Assignments grid. Owns the popover's draft state (including cycle);
 * only "Update Results" commits it upward. Port of prototype
 * `asgActiveChips` + the filter-panel wiring in `assignmentsTab`.
 */
export function AssignmentFilterBar({
  search,
  onSearchChange,
  filters,
  cycleId,
  cycles,
  projectOptions,
  subjectOptions,
  onApply,
  onClear,
}: AssignmentFilterBarProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [draft, setDraft] = useState<AssignmentFilterDraft | null>(null);

  const cycleLabel = cycles.find((c) => c.id === cycleId)?.label ?? cycleId;

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setDraft({ ...filters, cycleId });
  };
  const handleClose = () => {
    setAnchorEl(null);
    setDraft(null);
  };
  const handleApply = () => {
    if (!draft) return;
    onApply({ project: draft.project, subject: draft.subject, status: draft.status }, draft.cycleId);
    handleClose();
  };
  const handleClear = () => {
    onClear();
    handleClose();
  };
  const removeFilter = (key: keyof AssignmentFilters) => onApply({ ...filters, [key]: "all" }, cycleId);

  const chips: { key: string; label: string; onRemove: () => void }[] = [];
  if (cycleId !== CURRENT_CYCLE) {
    chips.push({ key: "cycle", label: `Cycle: ${cycleLabel}`, onRemove: () => onApply(filters, CURRENT_CYCLE) });
  }
  if (filters.project !== "all") {
    chips.push({ key: "project", label: `Project: ${filters.project}`, onRemove: () => removeFilter("project") });
  }
  if (filters.subject !== "all") {
    chips.push({ key: "subject", label: `Employee: ${filters.subject}`, onRemove: () => removeFilter("subject") });
  }
  if (filters.status !== "all") {
    chips.push({
      key: "status",
      label: `Status: ${STATUS_LABEL[filters.status]}`,
      onRemove: () => removeFilter("status"),
    });
  }

  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", flexWrap: "wrap", rowGap: 1 }}>
      <TextField
        size="small"
        placeholder="Search employee or reviewer…"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        sx={{ minWidth: 240, flex: 1 }}
      />
      {chips.length > 0 && (
        <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", flexWrap: "wrap" }}>
          <Typography variant="body2" color="text.secondary">
            Filtered by
          </Typography>
          {chips.map((chip) => (
            <Chip key={chip.key} size="small" label={chip.label} onDelete={chip.onRemove} />
          ))}
        </Stack>
      )}
      <Button
        size="small"
        variant={anchorEl ? "contained" : "outlined"}
        startIcon={<FilterAltOutlinedIcon fontSize="small" />}
        onClick={handleOpen}
      >
        Filters
      </Button>
      {draft && (
        <AssignmentFilterPopover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={handleClose}
          cycles={cycles}
          draft={draft}
          onDraftChange={(patch) => setDraft((prev) => (prev ? { ...prev, ...patch } : prev))}
          projectOptions={projectOptions}
          subjectOptions={subjectOptions}
          onClear={handleClear}
          onApply={handleApply}
        />
      )}
    </Stack>
  );
}

export default AssignmentFilterBar;
