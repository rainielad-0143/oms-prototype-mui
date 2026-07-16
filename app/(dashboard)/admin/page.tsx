"use client";

import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useRole } from "@/app/providers/role-provider";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import { useToast } from "@/app/components/ui/app-dialog";
import { nextId } from "@/app/components/admin/admin-shared";
import { UsersTab } from "@/app/components/admin/users-tab";
import { ManageUserDialog } from "@/app/components/admin/manage-user-dialog";
import { DepartmentsTab } from "@/app/components/admin/departments-tab";
import { DepartmentDialog } from "@/app/components/admin/department-dialog";
import { TeamsTab } from "@/app/components/admin/teams-tab";
import { TeamDialog } from "@/app/components/admin/team-dialog";
import { TemplatesTab } from "@/app/components/admin/templates-tab";
import { ApplyTemplateDialog } from "@/app/components/admin/apply-template-dialog";
import { TemplateBuilderDialog } from "@/app/components/admin/template-builder-dialog";
import { EMPLOYEES } from "@/lib/data/employees";
import { LIMITS } from "@/lib/data/objectives";
import { ORG_DEPARTMENTS, TEAMS } from "@/lib/data/org";
import { OBJECTIVE_TEMPLATES } from "@/lib/data/objective-templates";
import type { Employee, ObjectiveTemplate, OrgDepartment, Team } from "@/lib/types";
import { PageStack } from "@/lib/theme/components";

type AdminTab = "users" | "departments" | "teams" | "templates";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "users", label: "Users" },
  { id: "departments", label: "Departments" },
  { id: "teams", label: "Teams" },
  { id: "templates", label: "Templates" },
];

/**
 * Admin / OMS — organization management console. Leader-only: an employee
 * landing here (direct nav) is redirected to Analytics. Manages users,
 * departments, teams, and objective templates in local session state.
 * Port of prototype `Views.admin`.
 */
export default function AdminPage() {
  const { role, hydrated } = useRole();
  const router = useRouter();
  const { showToast, toastElement } = useToast();
  const { objectives, period, addOrganizationObjective, addPersonalObjective } = useObjectivesSession();

  const [tab, setTab] = useState<AdminTab>("users");
  const [users, setUsers] = useState<Employee[]>(() => EMPLOYEES.map((u) => ({ ...u })));
  const [departments, setDepartments] = useState<OrgDepartment[]>(() => ORG_DEPARTMENTS.map((d) => ({ ...d })));
  const [teams, setTeams] = useState<Team[]>(() => TEAMS.map((t) => ({ ...t })));
  const [templates, setTemplates] = useState<ObjectiveTemplate[]>(() => OBJECTIVE_TEMPLATES.map((t) => ({ ...t })));

  const [manageUserId, setManageUserId] = useState<number | null>(null);
  const [deptDialogOpen, setDeptDialogOpen] = useState(false);
  const [editingDeptId, setEditingDeptId] = useState<number | null>(null);
  const [teamDialogOpen, setTeamDialogOpen] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState<number | null>(null);
  const [applyTemplateId, setApplyTemplateId] = useState<number | null>(null);
  const [builderOpen, setBuilderOpen] = useState(false);
  // Incrementing "open" nonces so the dept/team dialogs remount (and re-seed
  // fresh local state) on every open — including repeat "+ Add" clicks, which
  // an id alone can't distinguish since a new record has no id yet.
  const [deptDialogSeq, setDeptDialogSeq] = useState(0);
  const [teamDialogSeq, setTeamDialogSeq] = useState(0);

  // Page-level leader guard (belt-and-suspenders alongside AppShell's route
  // guard) — see feedback/page.tsx and evidence-review/page.tsx for the same pattern.
  useEffect(() => {
    if (hydrated && role !== "leader") {
      router.replace("/analytics");
    }
  }, [hydrated, role, router]);

  if (!hydrated || role !== "leader") {
    return null;
  }

  const handleTabChange = (_event: MouseEvent<HTMLElement>, next: AdminTab | null) => {
    if (next) setTab(next);
  };

  // --- Users ---
  const manageUser = users.find((u) => u.id === manageUserId) ?? null;
  const handleSync = () => showToast(`Synced ${users.length} users from the Central DB.`);
  const handleSaveUser = (id: number, input: { obsRole: "employee" | "leader"; dept: string; active: boolean }) => {
    const user = users.find((u) => u.id === id);
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...input } : u)));
    if (user) showToast(`Updated OBS access for ${user.name}.`);
  };

  // --- Departments ---
  const editingDept = departments.find((d) => d.id === editingDeptId) ?? null;
  const activeDepartments = departments.filter((d) => d.active);
  const handleSaveDept = (input: { name: string; description: string; lead: string; active: boolean }) => {
    if (editingDeptId != null) {
      setDepartments((prev) => prev.map((d) => (d.id === editingDeptId ? { ...d, ...input } : d)));
    } else {
      setDepartments((prev) => [...prev, { id: nextId(prev), ...input }]);
    }
    showToast(`Department "${input.name}" ${editingDeptId != null ? "updated" : "created"}.`);
  };

  // --- Teams ---
  const editingTeam = teams.find((t) => t.id === editingTeamId) ?? null;
  const handleSaveTeam = (input: { name: string; department: string; lead: string; members: string[]; active: boolean }) => {
    if (editingTeamId != null) {
      setTeams((prev) => prev.map((t) => (t.id === editingTeamId ? { ...t, ...input } : t)));
    } else {
      setTeams((prev) => [...prev, { id: nextId(prev), ...input }]);
    }
    showToast(`Team "${input.name}" ${editingTeamId != null ? "updated" : "created"}.`);
  };

  // --- Templates ---
  const applyTemplate = templates.find((t) => t.id === applyTemplateId) ?? null;
  const activeEmployees = users.filter((u) => u.active);
  const handleDeleteTemplate = (id: number) => {
    const template = templates.find((t) => t.id === id);
    setTemplates((prev) => prev.filter((t) => t.id !== id));
    if (template) showToast(`Template "${template.name}" deleted.`);
  };
  const handleSaveTemplateBuilder = (input: Omit<ObjectiveTemplate, "id">) => {
    setTemplates((prev) => [...prev, { id: nextId(prev), ...input }]);
    showToast(`Template "${input.name}" created.`);
  };

  return (
    <PageStack spacing={2}>
      <ToggleButtonGroup
        exclusive
        value={tab}
        onChange={handleTabChange}
        size="small"
        aria-label="Admin tabs"
        sx={{ alignSelf: "flex-start" }}
      >
        {TABS.map((t) => (
          <ToggleButton key={t.id} value={t.id} aria-label={t.label}>
            {t.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {tab === "users" && (
        <UsersTab users={users} onManage={setManageUserId} onSync={handleSync} />
      )}
      {tab === "departments" && (
        <DepartmentsTab
          departments={departments}
          teams={teams}
          employees={users}
          onAdd={() => {
            setEditingDeptId(null);
            setDeptDialogSeq((n) => n + 1);
            setDeptDialogOpen(true);
          }}
          onManage={(id) => {
            setEditingDeptId(id);
            setDeptDialogSeq((n) => n + 1);
            setDeptDialogOpen(true);
          }}
        />
      )}
      {tab === "teams" && (
        <TeamsTab
          teams={teams}
          onAdd={() => {
            setEditingTeamId(null);
            setTeamDialogSeq((n) => n + 1);
            setTeamDialogOpen(true);
          }}
          onManage={(id) => {
            setEditingTeamId(id);
            setTeamDialogSeq((n) => n + 1);
            setTeamDialogOpen(true);
          }}
        />
      )}
      {tab === "templates" && (
        <TemplatesTab
          templates={templates}
          period={period}
          limits={LIMITS}
          onNew={() => setBuilderOpen(true)}
          onApply={setApplyTemplateId}
          onDelete={handleDeleteTemplate}
        />
      )}

      <ManageUserDialog
        key={manageUser?.id ?? "closed"}
        user={manageUser}
        departments={activeDepartments}
        onClose={() => setManageUserId(null)}
        onSave={handleSaveUser}
      />
      <DepartmentDialog
        key={`dept-${editingDeptId ?? "new"}-${deptDialogSeq}`}
        open={deptDialogOpen}
        department={editingDept}
        users={users}
        onClose={() => setDeptDialogOpen(false)}
        onSave={handleSaveDept}
      />
      <TeamDialog
        key={`team-${editingTeamId ?? "new"}-${teamDialogSeq}`}
        open={teamDialogOpen}
        team={editingTeam}
        departments={departments}
        employees={users}
        onClose={() => setTeamDialogOpen(false)}
        onSave={handleSaveTeam}
      />
      <ApplyTemplateDialog
        template={applyTemplate}
        employees={activeEmployees}
        objectives={objectives}
        period={period}
        limits={LIMITS}
        onClose={() => setApplyTemplateId(null)}
        addOrganizationObjective={addOrganizationObjective}
        addPersonalObjective={addPersonalObjective}
        showToast={showToast}
      />
      <TemplateBuilderDialog open={builderOpen} onClose={() => setBuilderOpen(false)} onSave={handleSaveTemplateBuilder} />

      {toastElement}
    </PageStack>
  );
}
