"use client";

import React from "react";
import { ThemeModeProvider } from "./theme-mode-provider";
import { RoleProvider } from "./role-provider";
import { FeedbackSessionProvider } from "./feedback-session-provider";

type AppProvidersProps = {
  children: React.ReactNode;
};

/** Composes every client-side provider the app needs (theme + role + feedback session). */
export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <ThemeModeProvider>
      <RoleProvider>
        <FeedbackSessionProvider>{children}</FeedbackSessionProvider>
      </RoleProvider>
    </ThemeModeProvider>
  );
};

export default AppProviders;
