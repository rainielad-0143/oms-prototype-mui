"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRole } from "@/app/providers/role-provider";
import { useObjectivesSession } from "@/app/providers/objectives-session-provider";
import { useToast } from "@/app/components/ui/app-dialog";
import { EvidenceTable, type EvidenceRow } from "@/app/components/evidence-review/evidence-table";
import {
  AttachEvidenceDialog,
  type AttachEvidenceInput,
} from "@/app/components/evidence-review/attach-evidence-dialog";
import { PageStack, SectionHeading } from "@/lib/theme/components";

/**
 * "Evidence Review & Curation" — leader reviews evidence auto-collected
 * across the team's current-period objectives, curates what matters, removes
 * noise, and attaches anything missing. Leader-only: an employee landing here
 * (direct nav) is redirected to Analytics. Port of prototype `Views.evidence`.
 */
export default function EvidenceReviewPage() {
  const { role, hydrated } = useRole();
  const router = useRouter();
  const { showToast, toastElement } = useToast();
  const { objectives, period, toggleEvidenceCurated, removeEvidence, attachEvidence } = useObjectivesSession();

  const [attachOpen, setAttachOpen] = useState(false);

  // Page-level leader guard (belt-and-suspenders alongside AppShell's route
  // guard) — see feedback/page.tsx for the same pattern.
  useEffect(() => {
    if (hydrated && role !== "leader") {
      router.replace("/analytics");
    }
  }, [hydrated, role, router]);

  const currentObjectives = useMemo(
    () => objectives.filter((o) => o.period === period && !o.archived),
    [objectives, period],
  );

  const rows: EvidenceRow[] = useMemo(
    () =>
      currentObjectives.flatMap((o) =>
        o.evidence.map((e, index) => ({
          objId: o.id,
          index,
          owner: o.owner,
          objectiveTitle: o.title,
          src: e.src,
          text: e.text,
          curated: e.curated,
        })),
      ),
    [currentObjectives],
  );

  if (!hydrated || role !== "leader") {
    return null;
  }

  const curatedCount = rows.filter((r) => r.curated).length;

  const handleAttach = ({ objId, src, text }: AttachEvidenceInput) => {
    attachEvidence(objId, { src, text });
  };

  const handleRemove = (objId: number, index: number) => {
    removeEvidence(objId, index);
    showToast("Evidence removed.");
  };

  return (
    <PageStack spacing={2}>
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25}>
          <SectionHeading>Evidence Review &amp; Curation</SectionHeading>
          <Typography variant="body2" color="text.secondary">
            {rows.length} item{rows.length === 1 ? "" : "s"} · {curatedCount} curated · {period}
          </Typography>
        </Stack>
        <Button variant="contained" onClick={() => setAttachOpen(true)}>
          + Attach evidence
        </Button>
      </Stack>

      <Typography variant="body2" color="text.secondary">
        Review evidence auto-collected from GitHub · Backlog · Slack, curate what matters, and attach anything
        missing.
      </Typography>

      <EvidenceTable rows={rows} onToggleCurated={toggleEvidenceCurated} onRemove={handleRemove} />

      <AttachEvidenceDialog
        open={attachOpen}
        objectives={currentObjectives}
        onClose={() => setAttachOpen(false)}
        onAttach={handleAttach}
        showToast={showToast}
      />

      {toastElement}
    </PageStack>
  );
}
