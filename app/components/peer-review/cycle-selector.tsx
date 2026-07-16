"use client";

import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { CURRENT_CYCLE } from "@/lib/data/projects";
import type { EvalCycle } from "@/lib/types";

export type CycleSelectorProps = {
  cycles: EvalCycle[];
  value: string;
  onChange: (id: string) => void;
};

/**
 * Evaluation-cycle picker for Peer Review — shown at the top of "To Review".
 * (v2: on the leader's "Assignments" tab this moves inside the Filters
 * popover instead — see Phase 04-B.)
 */
export function CycleSelector({ cycles, value, onChange }: CycleSelectorProps) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
      <Typography variant="body2" color="text.secondary">
        Cycle
      </Typography>
      <TextField select size="small" value={value} onChange={(e) => onChange(e.target.value)} sx={{ minWidth: 200 }}>
        {cycles.map((c) => (
          <MenuItem key={c.id} value={c.id}>
            {c.label}
            {c.id === CURRENT_CYCLE ? " · current" : ""}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}

export default CycleSelector;
