"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { PersonCell } from "@/app/components/ui/person-cell";
import { Tag } from "@/app/components/ui/tag";
import { MemberEvalBadge } from "@/app/components/feedback/eval-start-card";
import { objectivesByOwner } from "@/lib/data/selectors";
import { EmptyStateText } from "@/lib/theme/components";
import type { Employee, Objective } from "@/lib/types";

export type MemberPickerDialogProps = {
  open: boolean;
  /** The leader's assigned employees. */
  employees: Employee[];
  /** All current-period objectives, used to compute each row's status badge. */
  objectives: Objective[];
  period: string;
  onClose: () => void;
  onSelect: (name: string) => void;
};

/**
 * Slack-style picker for the leader's assigned employees — a search field
 * that live-filters by name/role, and a scrollable list of clickable member
 * rows. Selecting a row focuses that member and closes the dialog.
 * Port of prototype `openMembersPanel`.
 */
export function MemberPickerDialog({ open, employees, objectives, period, onClose, onSelect }: MemberPickerDialogProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return employees;
    return employees.filter(
      (e) => e.name.toLowerCase().includes(needle) || (e.role || "").toLowerCase().includes(needle),
    );
  }, [employees, query]);

  const handleSelect = (name: string) => {
    onSelect(name);
    onClose();
  };

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return (
    <AppDialog open={open} onClose={handleClose} title="Assigned Employees">
      <Typography variant="body2" color="text.secondary" sx={{ mt: -1, mb: 2 }}>
        {employees.length} assigned to you
      </Typography>
      <TextField
        type="search"
        fullWidth
        size="small"
        placeholder="Find members…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ mb: 1 }}
        autoFocus
      />
      <Box sx={{ maxHeight: 380, overflow: "auto" }}>
        {filtered.length === 0 ? (
          <EmptyStateText>No employees match.</EmptyStateText>
        ) : (
          <Stack>
            {filtered.map((e, i) => (
              <Stack
                key={e.name}
                direction="row"
                spacing={1.25}
                onClick={() => handleSelect(e.name)}
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  py: 1.25,
                  px: 0.75,
                  mx: -0.75,
                  borderRadius: "9px",
                  cursor: "pointer",
                  borderBottom: i < filtered.length - 1 ? "1px solid" : "none",
                  borderColor: "divider",
                  "&:hover": { bgcolor: "action.hover" },
                }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <PersonCell name={e.name} sub={e.role} />
                  {e.obsRole === "leader" && <Tag>Leader</Tag>}
                </Stack>
                <MemberEvalBadge objectives={objectivesByOwner(objectives, e.name, period)} />
              </Stack>
            ))}
          </Stack>
        )}
      </Box>
    </AppDialog>
  );
}

export default MemberPickerDialog;
