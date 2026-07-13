"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/app/components/ui/section-card";
import { AppDialog } from "@/app/components/ui/app-dialog";
import { ReceivedEvalCard } from "@/app/components/feedback/received-eval-card";
import type { EvaluationHistoryEntry } from "@/lib/types";

export type FeedbackHistoryProps = {
  history: EvaluationHistoryEntry[];
};

/**
 * "Feedback History" — one row per past period with a "View" button that
 * opens that period's full evaluation card in a dialog (inModal mode, no
 * Acknowledge action). Port of prototype `historyList` + the `[data-hist]`
 * modal wiring in `ViewsWire["my-feedback"]`.
 */
export function FeedbackHistory({ history }: FeedbackHistoryProps) {
  const [viewIndex, setViewIndex] = useState<number | null>(null);
  const selected = viewIndex != null ? history[viewIndex] : undefined;

  return (
    <>
      <SectionCard title="Feedback History">
        {history.length === 0 ? (
          <Typography color="text.secondary" sx={{ textAlign: "center", py: 3.75 }}>
            No previous feedback.
          </Typography>
        ) : (
          <Stack divider={<Divider />}>
            {history.map((entry, index) => (
              <Stack
                key={`${entry.period}-${index}`}
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "space-between", py: 1.375 }}
              >
                <Typography variant="body2">
                  {entry.period} ·{" "}
                  <Box component="span" sx={{ fontWeight: 700 }}>
                    Score {entry.finalScore}
                  </Box>{" "}
                  <Box component="span" sx={{ color: "text.secondary" }}>
                    · by {entry.evaluator}
                  </Box>
                </Typography>
                <Button size="small" onClick={() => setViewIndex(index)}>
                  View
                </Button>
              </Stack>
            ))}
          </Stack>
        )}
      </SectionCard>

      <AppDialog
        open={selected != null}
        title={selected ? `Feedback · ${selected.period}` : ""}
        onClose={() => setViewIndex(null)}
        actions={
          <Button variant="contained" onClick={() => setViewIndex(null)}>
            Close
          </Button>
        }
      >
        {selected && <ReceivedEvalCard evaluation={selected} inModal />}
      </AppDialog>
    </>
  );
}

export default FeedbackHistory;
