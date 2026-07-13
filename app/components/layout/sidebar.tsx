"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Box, Button, List, ListItemButton, ListItemIcon, ListItemText, Stack, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { NAV_ITEMS } from "./nav-config";
import { useRole } from "@/app/providers/role-provider";

export const SIDEBAR_WIDTH = 232;

type SidebarProps = {
  /** Called after a nav item is clicked — used to close the mobile drawer. */
  onNavigate?: () => void;
};

/** Replaces prototype `.sidebar` (brand, nav list, sign-out footer). */
export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { role } = useRole();

  const handleSignOut = () => {
    try {
      localStorage.removeItem("titan-authed");
    } catch {
      // localStorage unavailable (private mode) — proceed anyway.
    }
    router.push("/");
  };

  const items = NAV_ITEMS.filter((item) => !item.leaderOnly || role === "leader");

  return (
    <Stack sx={{ height: "100%", width: SIDEBAR_WIDTH, px: 1.75, py: 2.25, justifyContent: "space-between" }}>
      <Box>
        <Stack direction="row" spacing={1.25} sx={{ alignItems: "flex-start", px: 1, pb: 2.5 }}>
          <Typography component="span" sx={{ color: "secondary.main", fontSize: 20, lineHeight: 1, flexShrink: 0 }}>
            ◆
          </Typography>
          <Typography sx={{ fontWeight: 700, fontSize: 13, lineHeight: 1.25, letterSpacing: 0 }}>
            Sun PH Objective Monitoring System (OBS)
          </Typography>
        </Stack>
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "text.disabled",
            px: 1.5,
            pb: 0.75,
          }}
        >
          Workspace
        </Typography>
        <List sx={{ display: "flex", flexDirection: "column", gap: 0.375, p: 0 }}>
          {items.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <ListItemButton
                key={item.href}
                component={Link}
                href={item.href}
                onClick={onNavigate}
                selected={active}
                sx={{
                  borderRadius: 1.125,
                  py: 1.125,
                  px: 1.5,
                  color: "text.secondary",
                  "& .MuiListItemText-primary": { fontSize: 14, fontWeight: 500 },
                  "&:hover": { bgcolor: "action.hover" },
                  "&.Mui-selected": {
                    bgcolor: "brand.accentSoft",
                    color: "brand.accentStrong",
                  },
                  "&.Mui-selected .MuiListItemText-primary": { fontWeight: 700 },
                  "&.Mui-selected .MuiListItemIcon-root": { color: "primary.main" },
                  "&.Mui-selected:hover": { bgcolor: "brand.accentSoft" },
                }}
              >
                <ListItemIcon sx={{ minWidth: 30, color: "inherit" }}>
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
      <Box sx={{ px: 1 }}>
        <Button
          onClick={handleSignOut}
          startIcon={<LogoutIcon fontSize="small" />}
          sx={{ justifyContent: "flex-start", color: "text.secondary", width: "100%", mb: 1 }}
        >
          Sign out
        </Button>
        <Typography sx={{ fontSize: 11, color: "text.disabled" }}>Prototype · dummy data</Typography>
      </Box>
    </Stack>
  );
}

export default Sidebar;
