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
import { nextConnectorId, nextCritId, nextId } from "@/app/components/admin/admin-shared";
import { UsersTab } from "@/app/components/admin/users-tab";
import { AssignEvaluatorDialog } from "@/app/components/admin/assign-evaluator-dialog";
import { TemplatesTab } from "@/app/components/admin/templates-tab";
import { ApplyTemplateDialog } from "@/app/components/admin/apply-template-dialog";
import { TemplateBuilderDialog } from "@/app/components/admin/template-builder-dialog";
import { PeerReviewTab } from "@/app/components/admin/peer-review-tab";
import { CriterionDialog } from "@/app/components/admin/criterion-dialog";
import { ConnectorsTab } from "@/app/components/admin/connectors-tab";
import { ConnectorDialog } from "@/app/components/admin/connector-dialog";
import { EMPLOYEES } from "@/lib/data/employees";
import { LIMITS } from "@/lib/data/objectives";
import { OBJECTIVE_TEMPLATES } from "@/lib/data/objective-templates";
import { PEER_REVIEW_TEMPLATE } from "@/lib/data/peer-review-template";
import { CONNECTORS } from "@/lib/data/connectors";
import type { Connector, Employee, ObjectiveTemplate, PeerReviewCriterion } from "@/lib/types";
import { PageStack } from "@/lib/theme/components";

type AdminTab = "users" | "templates" | "peer" | "connectors";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "users", label: "Users" },
  { id: "templates", label: "Templates" },
  { id: "peer", label: "Peer Review" },
  { id: "connectors", label: "Connectors" },
];

/**
 * Admin / OMS — organization management console. Leader-only: an employee
 * landing here (direct nav) is redirected to Analytics. Manages users,
 * objective templates, the peer-review criteria template, and connectors in
 * local session state. Port of prototype `Views.admin`.
 */
export default function AdminPage() {
  const { role, hydrated } = useRole();
  const router = useRouter();
  const { showToast, toastElement } = useToast();
  const { objectives, period, addOrganizationObjective } = useObjectivesSession();

  const [tab, setTab] = useState<AdminTab>("users");
  const [users, setUsers] = useState<Employee[]>(() => EMPLOYEES.map((u) => ({ ...u })));
  const [templates, setTemplates] = useState<ObjectiveTemplate[]>(() => OBJECTIVE_TEMPLATES.map((t) => ({ ...t })));
  const [criteria, setCriteria] = useState<PeerReviewCriterion[]>(() =>
    PEER_REVIEW_TEMPLATE.criteria.map((c) => ({ ...c })),
  );
  const [connectors, setConnectors] = useState<Connector[]>(() => CONNECTORS.map((c) => ({ ...c })));

  const [assignEvaluatorUserId, setAssignEvaluatorUserId] = useState<number | null>(null);
  const [applyTemplateId, setApplyTemplateId] = useState<number | null>(null);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [criterionDialogOpen, setCriterionDialogOpen] = useState(false);
  const [editingCriterionId, setEditingCriterionId] = useState<string | null>(null);
  const [connectorDialogOpen, setConnectorDialogOpen] = useState(false);
  const [editingConnectorId, setEditingConnectorId] = useState<string | null>(null);
  // Incrementing "open" nonces so the criterion/connector dialogs remount (and
  // re-seed fresh local state) on every open — including repeat "+ Add"
  // clicks, which an id alone can't distinguish since a new record has no id
  // yet.
  const [criterionDialogSeq, setCriterionDialogSeq] = useState(0);
  const [connectorDialogSeq, setConnectorDialogSeq] = useState(0);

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
  const assignEvaluatorUser = users.find((u) => u.id === assignEvaluatorUserId) ?? null;
  const handleSync = () => showToast(`Synced ${users.length} users from the Central DB.`);
  const handleSaveEvaluators = (id: number, evaluators: string[]) => {
    const user = users.find((u) => u.id === id);
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, evaluators } : u)));
    if (user) {
      showToast(
        evaluators.length
          ? `${user.name} will be evaluated by ${evaluators.join(", ")}.`
          : `Cleared evaluators for ${user.name}.`,
      );
    }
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

  // --- Peer Review criteria ---
  const editingCriterion = criteria.find((c) => c.id === editingCriterionId) ?? null;
  const handleSaveCriterion = (input: { label: string; description: string }) => {
    if (editingCriterionId != null) {
      setCriteria((prev) => prev.map((c) => (c.id === editingCriterionId ? { ...c, ...input } : c)));
      showToast(`Criterion "${input.label}" updated.`);
    } else {
      setCriteria((prev) => [...prev, { id: nextCritId(prev), ...input }]);
      showToast(`Criterion "${input.label}" added.`);
    }
  };
  const handleDeleteCriterion = (id: string) => {
    const criterion = criteria.find((c) => c.id === id);
    setCriteria((prev) => prev.filter((c) => c.id !== id));
    if (criterion) showToast(`Criterion "${criterion.label}" deleted.`);
  };

  // --- Connectors ---
  const editingConnector = connectors.find((c) => c.id === editingConnectorId) ?? null;
  const handleSaveConnector = (input: {
    name: string;
    category: string;
    mcpUrl: string;
    token: string;
    tools: string[];
    enabled: boolean;
  }) => {
    const status = input.enabled ? "connected" : "disconnected";
    if (editingConnectorId != null) {
      setConnectors((prev) =>
        prev.map((c) =>
          c.id === editingConnectorId
            ? {
                ...c,
                category: input.category,
                mcpUrl: input.mcpUrl,
                token: input.token,
                tools: input.tools,
                status,
                lastSync: input.enabled ? "just now" : c.lastSync,
              }
            : c,
        ),
      );
    } else {
      const id = nextConnectorId(input.name, connectors);
      setConnectors((prev) => [
        ...prev,
        {
          id,
          name: input.name,
          category: input.category,
          mcpUrl: input.mcpUrl,
          token: input.token,
          tools: input.tools,
          status,
          lastSync: input.enabled ? "just now" : "—",
        },
      ]);
    }
    showToast(`Connector "${input.name}" ${editingConnectorId != null ? "updated" : "added"}.`);
  };
  const handleToggleConnector = (id: string) => {
    const connector = connectors.find((c) => c.id === id);
    if (!connector) return;
    const nextStatus = connector.status === "connected" ? "disconnected" : "connected";
    setConnectors((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: nextStatus, lastSync: nextStatus === "connected" ? "just now" : c.lastSync } : c)),
    );
    showToast(`${connector.name} ${nextStatus === "connected" ? "connected" : "disconnected"}.`);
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
        <UsersTab users={users} onAssignEvaluator={setAssignEvaluatorUserId} onSync={handleSync} />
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
      {tab === "peer" && (
        <PeerReviewTab
          criteria={criteria}
          onAdd={() => {
            setEditingCriterionId(null);
            setCriterionDialogSeq((n) => n + 1);
            setCriterionDialogOpen(true);
          }}
          onEdit={(id) => {
            setEditingCriterionId(id);
            setCriterionDialogSeq((n) => n + 1);
            setCriterionDialogOpen(true);
          }}
          onDelete={handleDeleteCriterion}
        />
      )}
      {tab === "connectors" && (
        <ConnectorsTab
          connectors={connectors}
          onAdd={() => {
            setEditingConnectorId(null);
            setConnectorDialogSeq((n) => n + 1);
            setConnectorDialogOpen(true);
          }}
          onConfigure={(id) => {
            setEditingConnectorId(id);
            setConnectorDialogSeq((n) => n + 1);
            setConnectorDialogOpen(true);
          }}
          onToggle={handleToggleConnector}
        />
      )}

      <AssignEvaluatorDialog
        key={assignEvaluatorUser?.id ?? "closed"}
        user={assignEvaluatorUser}
        employees={users}
        onClose={() => setAssignEvaluatorUserId(null)}
        onSave={handleSaveEvaluators}
      />
      <CriterionDialog
        key={`crit-${editingCriterionId ?? "new"}-${criterionDialogSeq}`}
        open={criterionDialogOpen}
        criterion={editingCriterion}
        onClose={() => setCriterionDialogOpen(false)}
        onSave={handleSaveCriterion}
        showToast={showToast}
      />
      <ApplyTemplateDialog
        template={applyTemplate}
        employees={activeEmployees}
        objectives={objectives}
        period={period}
        limits={LIMITS}
        onClose={() => setApplyTemplateId(null)}
        addOrganizationObjective={addOrganizationObjective}
        showToast={showToast}
      />
      <TemplateBuilderDialog open={builderOpen} onClose={() => setBuilderOpen(false)} onSave={handleSaveTemplateBuilder} />
      <ConnectorDialog
        key={`conn-${editingConnectorId ?? "new"}-${connectorDialogSeq}`}
        open={connectorDialogOpen}
        connector={editingConnector}
        onClose={() => setConnectorDialogOpen(false)}
        onSave={handleSaveConnector}
      />

      {toastElement}
    </PageStack>
  );
}
