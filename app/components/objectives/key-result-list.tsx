"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { ProgressBar } from "@/app/components/ui/progress-bar";
import { statusToTone } from "@/app/components/analytics/objective-progress-rows";
import { pctStatus } from "@/lib/data/objective-status";
import { krProgress } from "@/lib/data/okr";
import type { KeyResult } from "@/lib/types";

export type KeyResultListProps = {
  keyResults: KeyResult[];
  /** Owner-side: allow inline editing of each KR's current value + "Edit key results". */
  editable?: boolean;
  /** Detail/read-only: append the manager score when one exists. */
  showManagerScore?: boolean;
  onChangeCurrent?: (index: number, current: number) => void;
  onEdit?: () => void;
};

/**
 * OKR key-result list — measurable outcomes for an objective. Renders each KR's
 * progress (start → current → target) with a progress bar. Owner-editable
 * (inline current value + "Edit key results") on the objective card; read-only
 * (optionally with the manager score) in the objective detail. Port of the
 * prototype `ObjOKR.krSelfList` / `krDetail`.
 */
export function KeyResultList({ keyResults, editable, showManagerScore, onChangeCurrent, onEdit }: KeyResultListProps) {
  if (!keyResults.length) {
    return (
      <Box sx={{ mt: 1 }}>
        <Typography variant="body2" color="text.secondary">
          No key results yet.
          {editable && onEdit && (
            <Button size="small" onClick={onEdit} sx={{ ml: 1 }}>
              Add key results
            </Button>
          )}
        </Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={1} sx={{ mt: 1.25 }}>
      <Typography variant="interSemiBoldUpper" color="text.secondary" sx={{ fontSize: 12 }}>
        Key Results
      </Typography>
      {keyResults.map((kr, i) => {
        const p = krProgress(kr);
        return (
          <Box key={kr.id}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "baseline", justifyContent: "space-between" }}>
              <Typography variant="body2">{kr.title}</Typography>
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", flexShrink: 0 }}>
                {editable ? (
                  <TextField
                    type="number"
                    size="small"
                    value={kr.current}
                    onChange={(e) => onChangeCurrent?.(i, Number(e.target.value))}
                    slotProps={{ htmlInput: { "aria-label": `${kr.title} current value` } }}
                    sx={{ width: 84 }}
                  />
                ) : (
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {kr.current}
                  </Typography>
                )}
                <Typography variant="body2" color="text.secondary">
                  / {kr.target} {kr.unit} · {p}%
                  {showManagerScore && kr.managerScore != null ? ` · mgr ${kr.managerScore}%` : ""}
                </Typography>
              </Stack>
            </Stack>
            <Box sx={{ mt: 0.5 }}>
              <ProgressBar value={p} tone={statusToTone(pctStatus(p))} />
            </Box>
          </Box>
        );
      })}
      {editable && onEdit && (
        <Box>
          <Button size="small" onClick={onEdit}>
            Edit key results
          </Button>
        </Box>
      )}
    </Stack>
  );
}

export default KeyResultList;
