"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { CheckList, type CheckListItem } from "@/app/components/ui/check-list";
import type { Employee, Objective, ObjectiveTemplate } from "@/lib/types";

export type ApplyTemplateDialogProps = {
  /** Template being applied, or null when the dialog is closed. */
  template: ObjectiveTemplate | null;
  employees: Employee[];
  objectives: Objective[];
  period: string;
  limits: { organization: number; personal: number };
  onClose: () => void;
  addOrganizationObjective: (owner: string, ownerInitials: string, input: { title: string; description: string }) => void;
  addPersonalObjective: (owner: string, ownerInitials: string, input: { title: string; description: string }) => void;
  showToast: (message: string) => void;
};

/**
 * Apply a template to one or more members: bulk-create its objectives for the
 * current period, honoring caps and skipping duplicate titles. Since the
 * objectives-session mutators are async (React state), running counts and
 * title sets are tracked locally per member across the applied items so caps
 * are enforced correctly within a single apply — mirrors prototype `applyTemplate`.
 */
export function ApplyTemplateDialog({
  template,
  employees,
  objectives,
  period,
  limits,
  onClose,
  addOrganizationObjective,
  addPersonalObjective,
  showToast,
}: ApplyTemplateDialogProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");

  if (!template) return null;

  // Reset local selection/error on every close (cancel, backdrop, or a
  // successful apply) so the next open — for this or another template —
  // always starts fresh, without needing an effect to sync from props.
  const handleClose = () => {
    setSelected([]);
    setError("");
    onClose();
  };

  const toggle = (name: string) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  };

  const preview: CheckListItem[] = template.items.map((i) => ({
    text: `${i.title} · ${i.category === "organization" ? "Org" : "Personal"}`,
    done: true,
  }));

  const handleApply = () => {
    if (!selected.length) {
      setError("Pick at least one member.");
      return;
    }
    let added = 0;
    let skipped = 0;
    selected.forEach((name) => {
      const employee = employees.find((e) => e.name === name);
      if (!employee) return;
      const mine = objectives.filter((o) => o.owner === name && o.period === period && !o.archived);
      let orgCount = mine.filter((o) => o.category === "organization").length;
      let personalCount = mine.filter((o) => o.category === "personal").length;
      const titles = new Set(mine.map((o) => o.title));
      template.items.forEach((item) => {
        const cap = item.category === "organization" ? limits.organization : limits.personal;
        const count = item.category === "organization" ? orgCount : personalCount;
        if (count >= cap || titles.has(item.title)) {
          skipped++;
          return;
        }
        if (item.category === "organization") {
          addOrganizationObjective(name, employee.initials, { title: item.title, description: item.description });
          orgCount++;
        } else {
          addPersonalObjective(name, employee.initials, { title: item.title, description: item.description });
          personalCount++;
        }
        titles.add(item.title);
        added++;
      });
    });
    handleClose();
    showToast(
      `Applied "${template.name}" to ${selected.length} member(s): ${added} objective(s) added${
        skipped ? `, ${skipped} skipped (cap or duplicate)` : ""
      }.`,
    );
  };

  return (
    <AppDialog
      open={Boolean(template)}
      onClose={handleClose}
      title={`Apply "${template.name}"`}
      actions={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleApply}>
            Apply template
          </Button>
        </>
      }
    >
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
          {template.cadence} · seeds {template.items.length} objective{template.items.length === 1 ? "" : "s"} per
          member for {period}
        </Typography>
        <Box>
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 0.5 }}>
            <Typography variant="body2">
              Assign to <Typography component="span" variant="caption" color="text.secondary">· one or more members</Typography>
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button size="small" variant="text" onClick={() => setSelected(employees.map((e) => e.name))}>
                Select all
              </Button>
              <Button size="small" variant="text" onClick={() => setSelected([])}>
                Clear
              </Button>
            </Stack>
          </Stack>
          <Box sx={{ maxHeight: 180, overflow: "auto", border: 1, borderColor: "divider", borderRadius: 1, p: 1 }}>
            {employees.map((e) => (
              <FormControlLabel
                key={e.id}
                sx={{ display: "flex", py: 0.25 }}
                control={<Checkbox checked={selected.includes(e.name)} onChange={() => toggle(e.name)} />}
                label={
                  <Typography variant="body2">
                    {e.name} <Typography component="span" variant="caption" color="text.secondary">· {e.dept}</Typography>
                  </Typography>
                }
              />
            ))}
          </Box>
        </Box>
        <Typography variant="body2" sx={{ mb: -1 }}>
          This template&apos;s objectives
        </Typography>
        <CheckList items={preview} />
        <Typography variant="caption" color="text.secondary">
          Objectives already at the cap or with a matching title are skipped (org {limits.organization} · personal{" "}
          {limits.personal}).
        </Typography>
        {error && (
          <Typography variant="body2" color="error">
            {error}
          </Typography>
        )}
      </Stack>
    </AppDialog>
  );
}

export default ApplyTemplateDialog;
