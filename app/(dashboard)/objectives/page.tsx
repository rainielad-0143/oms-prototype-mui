"use client";

import { useState } from "react";
import { ObjectivesTable } from "@/app/components/objectives/objectives-table";
import { ObjectiveDetailDialog } from "@/app/components/objectives/objective-detail-dialog";
import { CreateObjectiveDialog } from "@/app/components/objectives/create-objective-dialog";
import { getObjectivesByOwner } from "@/lib/data/selectors";
import { useCurrentUser } from "@/lib/hooks/use-current-user";

/**
 * "My Objectives" — personal for both roles; each user sees only their own
 * objectives. Port of prototype `Views.objectives(role)`.
 */
export default function ObjectivesPage() {
  const currentUser = useCurrentUser();
  const objectives = getObjectivesByOwner(currentUser.name);
  const [selectedObjectiveId, setSelectedObjectiveId] = useState<number | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <>
      <ObjectivesTable
        objectives={objectives}
        onSelect={setSelectedObjectiveId}
        onCreate={() => setCreateOpen(true)}
      />
      <ObjectiveDetailDialog
        objectiveId={selectedObjectiveId}
        onClose={() => setSelectedObjectiveId(null)}
      />
      <CreateObjectiveDialog open={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  );
}
