"use client";

import Checkbox from "@mui/material/Checkbox";
import Chip from "@mui/material/Chip";
import FormControlLabel from "@mui/material/FormControlLabel";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

/**
 * Focus Area options — where an objective's progress/evidence is measured
 * (multi-select, distinct from `category`). "Peer Review" isn't a valid
 * `EvidenceSource`, so this stays its own string union rather than reusing it.
 */
export const FOCUS_AREA_OPTIONS = ["GitHub", "Backlog", "Peer Review"] as const;

export type ObjectiveFormValue = {
  title: string;
  description: string;
  weight: string;
  focusAreas: string[];
  requiresProof: boolean;
};

export const EMPTY_OBJECTIVE_FORM_VALUE: ObjectiveFormValue = {
  title: "",
  description: "",
  weight: "",
  focusAreas: [],
  requiresProof: false,
};

export type ObjectiveFormFieldsProps = {
  value: ObjectiveFormValue;
  onChange: (value: ObjectiveFormValue) => void;
};

/**
 * Shared "create objective" field set — Title · Description · Weight/Measurement
 * · Focus Area (multi-select chips) · "Needs proof of output" — reused by every
 * create-objective dialog (Personal, Organization). Port of prototype `ObjForm`.
 */
export function ObjectiveFormFields({ value, onChange }: ObjectiveFormFieldsProps) {
  const set = (patch: Partial<ObjectiveFormValue>) => onChange({ ...value, ...patch });

  const handleFocusAreasChange = (event: SelectChangeEvent<string[]>) => {
    const next = event.target.value;
    set({ focusAreas: typeof next === "string" ? next.split(",") : next });
  };

  return (
    <Stack spacing={2}>
      <TextField
        label="Title"
        placeholder="e.g. Improve Test Coverage"
        value={value.title}
        onChange={(e) => set({ title: e.target.value })}
        fullWidth
      />
      <TextField
        label="Description"
        placeholder="What should this objective achieve?"
        value={value.description}
        onChange={(e) => set({ description: e.target.value })}
        multiline
        minRows={3}
        fullWidth
      />
      <TextField
        label="Weight / Measurement"
        placeholder="e.g. 30% · measured by PR merge rate"
        value={value.weight}
        onChange={(e) => set({ weight: e.target.value })}
        fullWidth
      />
      <Stack spacing={0.5}>
        <InputLabel id="objective-focus-areas-label" shrink>
          Focus Area
        </InputLabel>
        <Select
          labelId="objective-focus-areas-label"
          multiple
          displayEmpty
          value={value.focusAreas}
          onChange={handleFocusAreasChange}
          renderValue={(selected) =>
            selected.length ? (
              <Stack direction="row" spacing={0.5} sx={{ flexWrap: "wrap", rowGap: 0.5 }}>
                {selected.map((option) => (
                  <Chip key={option} label={option} size="small" />
                ))}
              </Stack>
            ) : (
              "Select focus area(s)…"
            )
          }
        >
          {FOCUS_AREA_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </Stack>
      <FormControlLabel
        control={
          <Checkbox
            checked={value.requiresProof}
            onChange={(e) => set({ requiresProof: e.target.checked })}
          />
        }
        label="Needs proof of output"
      />
    </Stack>
  );
}

export default ObjectiveFormFields;
