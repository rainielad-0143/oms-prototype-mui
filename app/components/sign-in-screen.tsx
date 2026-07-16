"use client";

import { Box, Divider, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CARD_SHADOW } from "@/lib/theme/shadows";

// Prototype login palette (evergreen). Matched 1:1 to prototype/styles.css
// `.auth*` / `.google-btn` tokens so the mocked login looks identical.
const ACCENT = "#5f9e3f";
const LIME = "#a6ce3a";
const GOOGLE_BLUE = "#4285f4";
const MUTED = "#6a746c";
const FAINT = "#9aa89c";
const TEXT = "#2b302c";
const BORDER = "#e8eee7";
const ACCENT_SOFT = "#e9f4dc";
const BTN_SHADOW = CARD_SHADOW;

/**
 * Mocked, centered single-button sign-in — port of prototype `login.html`
 * (commit ff9a9e1): plain diamond mark, app name, "Login to continue", one
 * two-cell "Sign in with Google" button (white G badge + gradient label), and
 * a subtle decorative wave. Role is no longer chosen at login; it defaults to
 * Employee (`role-provider.tsx`) and is switched afterward via the topbar.
 */
export const ContentClip = (): React.JSX.Element => {
  const router = useRouter();

  // Already signed in (fake auth) — skip straight to the app.
  useEffect(() => {
    try {
      if (localStorage.getItem("titan-authed") === "1") {
        router.replace("/analytics");
      }
    } catch {
      // localStorage unavailable (private mode) — stay on sign-in.
    }
  }, [router]);

  // Fake session only — mirrors prototype/login.js `signIn()`.
  const handleSignIn = () => {
    try {
      localStorage.setItem("titan-authed", "1");
    } catch {
      // localStorage unavailable — proceed anyway (fake auth, prototype).
    }
    router.push("/analytics");
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "#ffffff",
        display: "grid",
        placeItems: "center",
        position: "relative",
        overflow: "hidden",
        px: 3,
      }}
    >
      <Stack
        spacing={0}
        sx={{ position: "relative", zIndex: 1, width: 1, maxWidth: 460, alignItems: "center", textAlign: "center" }}
      >
        <Typography component="span" sx={{ fontSize: 46, lineHeight: 1, color: ACCENT }}>
          ◆
        </Typography>
        <Typography
          component="p"
          sx={{ mt: "12px", fontSize: "13px", fontWeight: 600, color: MUTED }}
        >
          Sun PH Objective Monitoring System (OBS)
        </Typography>
        <Typography
          component="h1"
          sx={{ mt: "20px", fontSize: "30px", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.25, color: TEXT }}
        >
          Login to continue
        </Typography>

        <Divider
          flexItem
          sx={{
            my: "24px",
            color: FAINT,
            fontSize: "12px",
            "&::before, &::after": { borderColor: BORDER },
          }}
        >
          with
        </Divider>

        <Box
          component="button"
          type="button"
          onClick={handleSignIn}
          sx={{
            display: "flex",
            alignItems: "stretch",
            width: 1,
            p: 0,
            border: "none",
            borderRadius: "9px",
            overflow: "hidden",
            cursor: "pointer",
            boxShadow: BTN_SHADOW,
            fontFamily: "inherit",
            transition: "filter .12s",
            "&:hover": { filter: "brightness(1.04)" },
          }}
        >
          <Box
            component="span"
            sx={{
              flexShrink: 0,
              width: 46,
              display: "grid",
              placeItems: "center",
              bgcolor: "#fff",
              color: GOOGLE_BLUE,
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            G
          </Box>
          <Box
            component="span"
            sx={{
              flex: 1,
              p: "14px",
              textAlign: "center",
              color: "#fff",
              fontWeight: 600,
              fontSize: "14px",
              background: `linear-gradient(90deg, ${ACCENT}, ${LIME})`,
            }}
          >
            Sign in with Google
          </Box>
        </Box>

        <Typography component="p" sx={{ mt: "22px", fontSize: "12px", color: FAINT }}>
          Prototype — sign-in is simulated; no real Google account is used.
        </Typography>
      </Stack>

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "34vh",
          zIndex: 0,
          pointerEvents: "none",
          opacity: 0.6,
          background: `linear-gradient(180deg, transparent 0%, ${ACCENT_SOFT} 100%)`,
        }}
      />
    </Box>
  );
};

export default ContentClip;
