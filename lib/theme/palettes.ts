import type { ThemeId } from "@/lib/types";

// Design tokens ported 1:1 from prototype/Team_Titan_prototype/prototype/styles.css
// (`:root` = evergreen, `[data-theme=...]` = the other 3 variants). Semantic
// status colors (green/amber/red/blue) intentionally stay constant across
// themes — only brand/neutral tokens vary, matching the CSS source.

export type StatusColor = {
  main: string;
  soft: string;
};

export type PaletteTokens = {
  mode: "light" | "dark";
  /** CTA / accent color (prototype `--lime`). */
  primary: string;
  /** Deep brand green (prototype `--green-deep`). */
  secondary: string;
  /** Page background (prototype `--bg`). */
  background: string;
  /** Card/paper surface (prototype `--surface`). */
  surface: string;
  text: {
    primary: string;
    secondary: string;
    /** Faintest text tone (prototype `--faint`), used for disabled text. */
    disabled: string;
  };
  /** Border/divider color (prototype `--border`). */
  divider: string;
  brand: {
    dark: string;
    forest: string;
    lime: string;
    accentSoft: string;
    track: string;
    onPrimary: string;
    /** Secondary surface tone (prototype `--surface-2`). */
    surface2: string;
    /** Secondary lime tone (prototype `--lime-2`). */
    lime2: string;
    /** Donut chart amber segment (prototype `--donut-amber`). */
    donutAmber: string;
    /** Text/icon sitting on `accentSoft` (prototype `--accent-strong`). */
    accentStrong: string;
  };
  status: {
    green: StatusColor;
    amber: StatusColor;
    red: StatusColor;
    blue: StatusColor;
  };
};

// Semantic status colors are shared by every theme (per styles.css comment).
const SHARED_STATUS: PaletteTokens["status"] = {
  green: { main: "#4e8a34", soft: "#e7f4d6" },
  amber: { main: "#d97706", soft: "#fdf3e3" },
  red: { main: "#dc2626", soft: "#fce8e8" },
  blue: { main: "#2563eb", soft: "#e8f0fe" },
};

export const PALETTES: Record<ThemeId, PaletteTokens> = {
  evergreen: {
    mode: "light",
    primary: "#a6ce3a",
    secondary: "#124b3a",
    background: "#f3f6f3",
    surface: "#ffffff",
    text: { primary: "#2b302c", secondary: "#6a746c", disabled: "#9aa89c" },
    divider: "#e8eee7",
    brand: {
      dark: "#0e3c2e",
      forest: "#124b3a",
      lime: "#a6ce3a",
      accentSoft: "#e9f4dc",
      track: "#eef0f4",
      onPrimary: "#16351f",
      surface2: "#f5f8f4",
      lime2: "#cfe89a",
      donutAmber: "#e6a23c",
      accentStrong: "#2f6b2a",
    },
    status: SHARED_STATUS,
  },
  indigo: {
    mode: "light",
    primary: "#5b5bd6",
    secondary: "#2c2c66",
    background: "#f6f7fb",
    surface: "#ffffff",
    text: { primary: "#1e2130", secondary: "#5c6479", disabled: "#9aa0b5" },
    divider: "#e7e8f0",
    brand: {
      dark: "#23234f",
      forest: "#2c2c66",
      lime: "#5b5bd6",
      accentSoft: "#eaeafb",
      track: "#ececf3",
      onPrimary: "#ffffff",
      surface2: "#f3f4f9",
      lime2: "#c7c7f2",
      donutAmber: "#e6a23c",
      accentStrong: "#4343b8",
    },
    status: SHARED_STATUS,
  },
  graphite: {
    mode: "light",
    primary: "#18181b",
    secondary: "#18181b",
    background: "#f7f7f8",
    surface: "#ffffff",
    text: { primary: "#18181b", secondary: "#6b6b74", disabled: "#a1a1aa" },
    divider: "#e6e6e8",
    brand: {
      dark: "#09090b",
      forest: "#18181b",
      lime: "#18181b",
      accentSoft: "#ececed",
      track: "#eaeaec",
      onPrimary: "#ffffff",
      surface2: "#f4f4f5",
      lime2: "#d4d4d8",
      donutAmber: "#e6a23c",
      accentStrong: "#18181b",
    },
    status: SHARED_STATUS,
  },
  midnight: {
    mode: "dark",
    primary: "#6bbf59",
    secondary: "#0c2a1f",
    background: "#0f1214",
    surface: "#171b1e",
    text: { primary: "#e6ebe8", secondary: "#9aa8a0", disabled: "#6b7873" },
    divider: "#2a3136",
    brand: {
      dark: "#082018",
      forest: "#0c2a1f",
      lime: "#6bbf59",
      accentSoft: "#1e3320",
      track: "#2a3136",
      onPrimary: "#0c2a1f",
      surface2: "#1e2427",
      lime2: "#2e5a2f",
      donutAmber: "#e6a23c",
      accentStrong: "#8fd97f",
    },
    status: SHARED_STATUS,
  },
};
