"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Box, Drawer } from "@mui/material";
import { Sidebar, SIDEBAR_WIDTH } from "./sidebar";
import { Topbar } from "./topbar";
import { useRole } from "@/app/providers/role-provider";

type AppShellProps = {
  children: ReactNode;
};

/**
 * The shared authenticated frame every `(dashboard)` page renders inside.
 * Replaces prototype `index.html` shell + the auth-gate `<script>` + the
 * role/route guard from `app.js` `render()`.
 */
export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { role, hydrated } = useRole();
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Fake-auth gate: unauthenticated visitors are sent back to sign-in.
  useEffect(() => {
    let authed = false;
    try {
      authed = localStorage.getItem("titan-authed") === "1";
    } catch {
      // localStorage unavailable (private mode) — treat as unauthenticated.
    }
    if (!authed) {
      router.replace("/");
    }
    // Intentional: syncing React state from an external, browser-only source
    // (localStorage) after mount is the standard way to avoid an SSR/CSR
    // hydration mismatch — this effect *is* the synchronization, not a
    // derived-state anti-pattern (same pattern as theme-mode-provider.tsx).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsAuthed(authed);
    setAuthChecked(true);
  }, [router]);

  // An employee must never sit on a leader-only view (giving feedback,
  // evidence review). Guarded by `hydrated` so a leader's persisted role
  // (read from localStorage after mount) isn't raced by the default
  // "employee" role on a hard refresh of one of these routes.
  useEffect(() => {
    if (!hydrated || role === "leader") return;
    if (pathname === "/feedback") {
      router.replace("/my-feedback");
    } else if (pathname === "/evidence-review" || pathname === "/admin") {
      router.replace("/analytics");
    }
  }, [hydrated, role, pathname, router]);

  // Render nothing until the auth check resolves, to avoid a content flash.
  if (!authChecked || !isAuthed) {
    return null;
  }

  // Hold rendering of leader-only routes until role hydration resolves, so
  // a leader never flashes/bounces due to the default "employee" role.
  if (!hydrated && (pathname === "/feedback" || pathname === "/evidence-review" || pathname === "/admin")) {
    return null;
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Box component="nav" sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { width: SIDEBAR_WIDTH, boxSizing: "border-box" },
          }}
        >
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              width: SIDEBAR_WIDTH,
              boxSizing: "border-box",
              borderRight: "1px solid",
              borderColor: "divider",
            },
          }}
        >
          <Sidebar />
        </Drawer>
      </Box>
      <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <Topbar onMenuClick={() => setMobileOpen(true)} />
        <Box
          component="main"
          sx={{
            flex: 1,
            p: 3.5,
            maxWidth: 1180,
            width: "100%",
            mx: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default AppShell;
