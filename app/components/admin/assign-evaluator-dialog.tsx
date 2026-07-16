"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { EmptyStateText } from "@/lib/theme/components";
import type { Employee } from "@/lib/types";

export type AssignEvaluatorDialogProps = {
  /** User being assigned evaluators, or null when the dialog is closed. */
  user: Employee | null;
  /** Full roster — active leaders (excluding the user) are offered as choices. */
  employees: Employee[];
  onClose: () => void;
  onSave: (id: number, evaluators: string[]) => void;
};

/**
 * Assign one or more evaluators (active leaders, excluding the user) to a
 * user. Identity/role/dept/status stay Central-DB-owned — OMS only sets
 * evaluators. Port of prototype `openAssignEvaluator`. The parent must render
 * this with `key={user?.id ?? "closed"}` so the form re-seeds fresh state per
 * user (avoids syncing local state from a prop via an effect).
 */
export function AssignEvaluatorDialog({ user, employees, onClose, onSave }: AssignEvaluatorDialogProps) {
  const [selected, setSelected] = useState<string[]>(user?.evaluators ?? []);

  const leaders = user
    ? employees.filter((e) => e.active && e.obsRole === "leader" && e.id !== user.id)
    : [];

  const toggle = (name: string) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  };

  const handleSave = () => {
    if (!user) return;
    onSave(user.id, selected);
    onClose();
  };

  return (
    <AppDialog
      open={user !== null}
      onClose={onClose}
      title="Assign Evaluator"
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </>
      }
    >
      {user && (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
            {user.name} · {user.obsRole === "leader" ? "Leader" : "Employee"} · {user.dept}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Choose the leader(s) who will evaluate {user.name} — a user can have more than one evaluator. Identity is
            owned by the Central DB; OMS only manages evaluator assignments.
          </Typography>
          <Box>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              Evaluators <Typography component="span" variant="caption" color="text.secondary">· active leaders</Typography>
            </Typography>
            {leaders.length ? (
              <Box sx={{ maxHeight: 200, overflow: "auto", border: 1, borderColor: "divider", borderRadius: 1, p: 1 }}>
                {leaders.map((l) => (
                  <FormControlLabel
                    key={l.id}
                    sx={{ display: "flex", py: 0.25 }}
                    control={<Checkbox checked={selected.includes(l.name)} onChange={() => toggle(l.name)} />}
                    label={
                      <Typography variant="body2">
                        {l.name} <Typography component="span" variant="caption" color="text.secondary">· {l.dept}</Typography>
                      </Typography>
                    }
                  />
                ))}
              </Box>
            ) : (
              <EmptyStateText sx={{ py: 1.5 }}>No active leaders available to assign.</EmptyStateText>
            )}
          </Box>
        </Stack>
      )}
    </AppDialog>
  );
}

export default AssignEvaluatorDialog;
