"use client";

import React from "react";
import { ThemeModeProvider } from "./theme-mode-provider";
import { RoleProvider } from "./role-provider";
import { ObjectivesSessionProvider } from "./objectives-session-provider";
import { FeedbackSessionProvider } from "./feedback-session-provider";
import { PeerReviewSessionProvider } from "./peer-review-session-provider";

type AppProvidersProps = {
  children: React.ReactNode;
};

/** Composes every client-side provider the app needs (theme + role + objectives + feedback session). */
export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <ThemeModeProvider>
      <RoleProvider>
        <ObjectivesSessionProvider>
          <FeedbackSessionProvider>
            <PeerReviewSessionProvider>{children}</PeerReviewSessionProvider>
          </FeedbackSessionProvider>
        </ObjectivesSessionProvider>
      </RoleProvider>
    </ThemeModeProvider>
  );
};

export default AppProviders;
