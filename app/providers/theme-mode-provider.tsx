"use client";

import { CssBaseline, GlobalStyles, ThemeProvider as MuiThemeProvider } from "@mui/material";
import type { Theme } from "@mui/material/styles";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ThemeId } from "@/lib/types";
import { createAppTheme } from "@/lib/theme/create-theme";

const STORAGE_KEY = "titan-theme";
const DEFAULT_THEME_ID: ThemeId = "evergreen";
const VALID_THEME_IDS: ThemeId[] = ["evergreen", "indigo", "graphite", "midnight"];

type ThemeModeContextValue = {
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
};

const ThemeModeContext = createContext<ThemeModeContextValue | undefined>(undefined);

type ThemeModeProviderProps = {
  children: React.ReactNode;
};

export const ThemeModeProvider = ({ children }: ThemeModeProviderProps) => {
  // Start with the default on both server and first client render to avoid a
  // hydration mismatch; the real persisted value is applied in useEffect.
  const [themeId, setThemeIdState] = useState<ThemeId>(DEFAULT_THEME_ID);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && VALID_THEME_IDS.includes(stored as ThemeId)) {
        // Intentional: syncing React state from an external, browser-only
        // source (localStorage) after mount is the standard way to avoid an
        // SSR/CSR hydration mismatch — this effect *is* the synchronization,
        // not a derived-state anti-pattern.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setThemeIdState(stored as ThemeId);
      }
    } catch {
      // localStorage unavailable (e.g. private mode) — keep default.
    }
  }, []);

  const setThemeId = (id: ThemeId) => {
    setThemeIdState(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore persistence failure
    }
  };

  const theme = useMemo(() => createAppTheme(themeId), [themeId]);

  const contextValue = useMemo(() => ({ themeId, setThemeId }), [themeId]);

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles styles={(t: Theme) => globalStyles(t)} />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
};

function globalStyles(theme: Theme) {
  return {
    ":root": {
      "--animate-spin": "spin 1s linear infinite",
    },
    ".all-unset": {
      all: "unset" as const,
    },
    ".animate-fade-in": {
      animation: "fade-in 1s var(--animation-delay, 0s) ease forwards",
    },
    ".animate-fade-up": {
      animation: "fade-up 1s var(--animation-delay, 0s) ease forwards",
    },
    ".animate-marquee": {
      animation: "marquee var(--duration) infinite linear",
    },
    ".animate-marquee-vertical": {
      animation: "marquee-vertical var(--duration) linear infinite",
    },
    ".animate-shimmer": {
      animation: "shimmer 8s infinite",
    },
    ".animate-spin": {
      animation: "var(--animate-spin)",
    },
    "@keyframes spin": {
      to: {
        transform: "rotate(1turn)",
      },
    },
    "@keyframes image-glow": {
      "0%": {
        opacity: 0,
        animationTimingFunction: "cubic-bezier(0.74, 0.25, 0.76, 1)",
      },
      "10%": {
        opacity: 0.7,
        animationTimingFunction: "cubic-bezier(0.12, 0.01, 0.08, 0.99)",
      },
      "100%": {
        opacity: 0.4,
      },
    },
    "@keyframes fade-in": {
      "0%": {
        opacity: 0,
        transform: "translateY(-10px)",
      },
      "100%": {
        opacity: 1,
        transform: "none",
      },
    },
    "@keyframes fade-up": {
      "0%": {
        opacity: 0,
        transform: "translateY(20px)",
      },
      "100%": {
        opacity: 1,
        transform: "none",
      },
    },
    "@keyframes shimmer": {
      "0%, 90%, 100%": {
        backgroundPosition: "calc(-100% - var(--shimmer-width)) 0",
      },
      "30%, 60%": {
        backgroundPosition: "calc(100% + var(--shimmer-width)) 0",
      },
    },
    "@keyframes marquee": {
      "0%": {
        transform: "translate(0)",
      },
      "100%": {
        transform: "translateX(calc(-100% - var(--gap)))",
      },
    },
    "@keyframes marquee-vertical": {
      "0%": {
        transform: "translateY(0)",
      },
      "100%": {
        transform: "translateY(calc(-100% - var(--gap)))",
      },
    },
    body: {
      backgroundColor: theme.palette.background.default,
      color: theme.palette.text.primary,
      fontFamily: theme.typography.fontFamily,
    },
  };
}

export function useThemeMode(): ThemeModeContextValue {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used within a ThemeModeProvider");
  }
  return ctx;
}
