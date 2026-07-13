"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { Box, Menu, MenuItem, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useThemeMode } from "@/app/providers/theme-mode-provider";
import { PALETTES } from "@/lib/theme/palettes";
import type { ThemeId } from "@/lib/types";

const THEME_ORDER: ThemeId[] = ["evergreen", "indigo", "graphite", "midnight"];
const THEME_NAMES: Record<ThemeId, string> = {
  evergreen: "Evergreen",
  indigo: "Indigo",
  graphite: "Graphite",
  midnight: "Midnight",
};

/**
 * Replaces prototype `#theme-switch` (dot + name + caret). Deviation: the
 * prototype cycles through palettes on click; here a Menu lists all 4 so the
 * user can pick directly — more production-friendly, per phase-02 spec.
 */
export function ThemeSwitcher() {
  const { themeId, setThemeId } = useThemeMode();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleSelect = (id: ThemeId) => {
    setThemeId(id);
    handleClose();
  };

  return (
    <>
      <Box
        component="button"
        type="button"
        onClick={handleOpen}
        aria-haspopup="menu"
        aria-expanded={open}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          cursor: "pointer",
          fontFamily: "inherit",
          bgcolor: "action.hover",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 999,
          py: 0.75,
          pl: 1.25,
          pr: 1.5,
          color: "text.primary",
          "&:hover": { borderColor: "primary.main" },
        }}
      >
        <Box
          sx={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            flexShrink: 0,
            bgcolor: PALETTES[themeId].primary,
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,.08)",
          }}
        />
        <Typography sx={{ fontSize: 13, fontWeight: 500, minWidth: 62, textAlign: "left" }}>
          {THEME_NAMES[themeId]}
        </Typography>
        <KeyboardArrowDownIcon sx={{ fontSize: 16, color: "text.disabled" }} />
      </Box>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {THEME_ORDER.map((id) => (
          <MenuItem key={id} selected={id === themeId} onClick={() => handleSelect(id)}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                bgcolor: PALETTES[id].primary,
                mr: 1.25,
                flexShrink: 0,
              }}
            />
            {THEME_NAMES[id]}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default ThemeSwitcher;
