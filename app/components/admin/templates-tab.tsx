"use client";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { Tag } from "@/app/components/ui/tag";
import type { ObjectiveTemplate } from "@/lib/types";
import { SectionHeading } from "@/lib/theme/components";

export type TemplatesTabProps = {
  templates: ObjectiveTemplate[];
  period: string;
  limits: { organization: number; personal: number };
  onNew: () => void;
  onApply: (id: number) => void;
  onDelete: (id: number) => void;
};

/** Objective Templates tab — reusable, assignable objective sets. Port of prototype `templatesTab`. */
export function TemplatesTab({ templates, period, limits, onNew, onApply, onDelete }: TemplatesTabProps) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <SectionHeading>Objective Templates</SectionHeading>
          <Typography variant="body2" color="text.secondary">
            {templates.length} reusable templates · build once, assign to many
          </Typography>
        </Stack>
        <Button variant="contained" onClick={onNew}>
          + New Template
        </Button>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Build a template from objectives, then assign it to one or more members to seed their {period} objectives.
        Caps enforced (org {limits.organization} · personal {limits.personal}); duplicate titles are skipped.
      </Typography>
      <SectionCard>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Template</TableCell>
              <TableCell>Cadence</TableCell>
              <TableCell>Objectives</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {templates.length ? (
              templates.map((t) => {
                const orgCount = t.items.filter((i) => i.category === "organization").length;
                const perCount = t.items.filter((i) => i.category === "personal").length;
                return (
                  <TableRow key={t.id}>
                    <TableCell>
                      <Typography sx={{ fontWeight: 700 }}>{t.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {t.description}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Tag>{t.cadence}</Tag>
                    </TableCell>
                    <TableCell>
                      {orgCount} org · {perCount} personal
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="contained" onClick={() => onApply(t.id)} sx={{ mr: 1 }}>
                        Apply
                      </Button>
                      <Button size="small" color="error" onClick={() => onDelete(t.id)}>
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <Typography variant="body2" color="text.secondary">
                    No templates yet — create one to reuse across members.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </SectionCard>
    </Stack>
  );
}

export default TemplatesTab;
