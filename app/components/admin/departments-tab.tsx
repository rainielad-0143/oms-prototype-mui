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
import { StatusBadge } from "@/app/components/admin/admin-shared";
import type { Employee, OrgDepartment, Team } from "@/lib/types";
import { SectionHeading } from "@/lib/theme/components";

export type DepartmentsTabProps = {
  departments: OrgDepartment[];
  teams: Team[];
  employees: Employee[];
  onAdd: () => void;
  onManage: (id: number) => void;
};

/** Departments tab — organizational grouping. Port of prototype `departmentsTab`. */
export function DepartmentsTab({ departments, teams, employees, onAdd, onManage }: DepartmentsTabProps) {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <SectionHeading>Departments</SectionHeading>
          <Typography variant="body2" color="text.secondary">
            {departments.length} departments · organizational grouping
          </Typography>
        </Stack>
        <Button variant="contained" onClick={onAdd}>
          + Add Department
        </Button>
      </Stack>
      <SectionCard>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Department</TableCell>
              <TableCell>Lead</TableCell>
              <TableCell>Teams</TableCell>
              <TableCell>Members</TableCell>
              <TableCell>Status</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {departments.map((d) => {
              const teamCount = teams.filter((t) => t.department === d.name).length;
              const memberCount = employees.filter((e) => e.dept === d.name).length;
              return (
                <TableRow key={d.id} hover sx={{ cursor: "pointer" }} onClick={() => onManage(d.id)}>
                  <TableCell>
                    <Typography sx={{ fontWeight: 700 }}>{d.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {d.description}
                    </Typography>
                  </TableCell>
                  <TableCell>{d.lead}</TableCell>
                  <TableCell>{teamCount}</TableCell>
                  <TableCell>{memberCount}</TableCell>
                  <TableCell>
                    <StatusBadge active={d.active} />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onManage(d.id);
                      }}
                    >
                      Manage
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </SectionCard>
    </Stack>
  );
}

export default DepartmentsTab;
