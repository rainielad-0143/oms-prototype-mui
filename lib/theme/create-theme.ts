import { createTheme, type Theme } from "@mui/material/styles";
import React from "react";
import type { ThemeId } from "@/lib/types";
import { PALETTES } from "./palettes";
import { typography } from "./typography";
import { createComponentOverrides } from "./component-overrides";

// Module augmentation for the custom `brand` palette slot and the extra
// Typography variants used across the app (sign-in screen depends on these
// Typography variants existing on the theme). Moved here from the old
// app/components/theme-provider.tsx — this is the single source now.
declare module "@mui/material/styles" {
  interface Palette {
    brand: {
      dark: string;
      forest: string;
      lime: string;
      focus: string;
      white: string;
      backgroundLight: string;
      borderLight: string;
      textMuted: string;
      // Extra tokens added for the UI kit (charts, chips) — additive, does
      // not remove any of the original fields above.
      accentSoft: string;
      track: string;
      onPrimary: string;
      // Fidelity-polish tokens (prototype `--surface-2`, `--lime-2`,
      // `--donut-amber`, `--accent-strong`) — additive.
      surface2: string;
      lime2: string;
      donutAmber: string;
      accentStrong: string;
    };
    // Semantic status pairs (soft bg + solid text) ported from the prototype
    // `.badge.{green,amber,red,blue}` — theme-invariant. Used by StatusChip
    // and other badge-style chips so their colors match the prototype exactly.
    status: {
      green: { main: string; soft: string };
      amber: { main: string; soft: string };
      red: { main: string; soft: string };
      blue: { main: string; soft: string };
    };
  }

  interface PaletteOptions {
    brand?: {
      dark?: string;
      forest?: string;
      lime?: string;
      focus?: string;
      white?: string;
      backgroundLight?: string;
      borderLight?: string;
      textMuted?: string;
      accentSoft?: string;
      track?: string;
      onPrimary?: string;
      surface2?: string;
      lime2?: string;
      donutAmber?: string;
      accentStrong?: string;
    };
    status?: {
      green: { main: string; soft: string };
      amber: { main: string; soft: string };
      red: { main: string; soft: string };
      blue: { main: string; soft: string };
    };
  }

  interface TypeText {
    muted?: string;
  }

  interface TypographyVariants {
    interBoldHero: React.CSSProperties;
    interExtraBold: React.CSSProperties;
    interMedium: React.CSSProperties;
    interSemiBold: React.CSSProperties;
    interSemiBoldUnderline: React.CSSProperties;
    interBoldUpper: React.CSSProperties;
    interSemiBoldUpper: React.CSSProperties;
    interDisplay: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    interBoldHero?: React.CSSProperties;
    interExtraBold?: React.CSSProperties;
    interMedium?: React.CSSProperties;
    interSemiBold?: React.CSSProperties;
    interSemiBoldUnderline?: React.CSSProperties;
    interBoldUpper?: React.CSSProperties;
    interSemiBoldUpper?: React.CSSProperties;
    interDisplay?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    interBoldHero: true;
    interExtraBold: true;
    interMedium: true;
    interSemiBold: true;
    interSemiBoldUnderline: true;
    interBoldUpper: true;
    interSemiBoldUpper: true;
    interDisplay: true;
  }
}

/** Factory: build the full MUI theme for a given palette/theme id. */
export function createAppTheme(themeId: ThemeId): Theme {
  const tokens = PALETTES[themeId];

  return createTheme({
    palette: {
      mode: tokens.mode,
      primary: {
        main: tokens.primary,
        contrastText: tokens.brand.onPrimary,
      },
      secondary: {
        main: tokens.secondary,
        contrastText: "#FFFFFF",
      },
      success: {
        main: tokens.status.green.main,
        contrastText: "#ffffff",
      },
      error: {
        main: tokens.status.red.main,
      },
      warning: {
        main: tokens.status.amber.main,
      },
      info: {
        main: tokens.status.blue.main,
      },
      background: {
        default: tokens.background,
        paper: tokens.surface,
      },
      text: {
        primary: tokens.text.primary,
        secondary: tokens.text.secondary,
        disabled: tokens.text.disabled,
        muted: tokens.text.secondary,
      },
      divider: tokens.divider,
      brand: {
        dark: tokens.brand.dark,
        forest: tokens.brand.forest,
        lime: tokens.brand.lime,
        focus: tokens.status.blue.main,
        white: "#FFFFFF",
        backgroundLight: tokens.background,
        borderLight: tokens.divider,
        textMuted: tokens.text.secondary,
        accentSoft: tokens.brand.accentSoft,
        track: tokens.brand.track,
        onPrimary: tokens.brand.onPrimary,
        surface2: tokens.brand.surface2,
        lime2: tokens.brand.lime2,
        donutAmber: tokens.brand.donutAmber,
        accentStrong: tokens.brand.accentStrong,
      },
      status: tokens.status,
    },
    // Matches prototype `--r-card: 14px` (cards, tiles, dialogs via MuiPaper).
    // Buttons/inputs override this with the prototype `--r-btn: 9px`.
    shape: {
      borderRadius: 14,
    },
    typography,
    components: createComponentOverrides(tokens),
  });
}
