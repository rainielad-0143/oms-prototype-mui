"use client";

import { usePathname } from "next/navigation";
import { AppBar, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { PAGE_TITLES } from "./nav-config";
import { ThemeSwitcher } from "./theme-switcher";
import { RoleToggle } from "./role-toggle";
import { UserChip } from "./user-chip";

type TopbarProps = {
  onMenuClick: () => void;
};

/** Replaces prototype `.topbar` (mobile menu + title + theme/role/user). */
export function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] ?? "";

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          px: { xs: 2, md: 3.5 },
          py: 1.75,
          gap: 2,
          minHeight: "auto",
          flexWrap: "wrap",
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", flex: 1, minWidth: 0 }}>
          <IconButton
            onClick={onMenuClick}
            aria-label="Open navigation"
            sx={{ display: { xs: "inline-flex", md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography noWrap sx={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" }}>
            {title}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center", flexWrap: "wrap" }}>
          <ThemeSwitcher />
          <RoleToggle />
          <UserChip />
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Topbar;
