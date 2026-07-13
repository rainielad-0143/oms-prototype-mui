"use client";

// Thin compatibility shim: the real implementation now lives in
// app/providers/theme-mode-provider.tsx (+ role-provider.tsx, composed by
// app-providers.tsx). Kept so any existing `./components/theme-provider`
// import keeps resolving. Prefer importing AppProviders directly for new code.
import { ThemeModeProvider } from "@/app/providers/theme-mode-provider";

export const ThemeProvider = ThemeModeProvider;

export default ThemeProvider;
