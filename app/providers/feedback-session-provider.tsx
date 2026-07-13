"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { GOOGLE_CAL, SCHEDULED_EVALUATIONS } from "@/lib/data/evaluations";
import type { ScheduledEval } from "@/lib/types";

type FeedbackSessionContextValue = {
  scheduled: ScheduledEval[];
  googleConnected: boolean;
  /** Append a new scheduled evaluation. */
  addScheduled: (entry: ScheduledEval) => void;
  /** Remove a scheduled evaluation by id. */
  removeScheduled: (id: number) => void;
  /** Flip the mocked Google Calendar connection state. */
  toggleGoogleConnected: () => void;
};

const FeedbackSessionContext = createContext<FeedbackSessionContextValue | undefined>(undefined);

type FeedbackSessionProviderProps = {
  children: React.ReactNode;
};

/**
 * Holds the leader's in-session Feedback view state (scheduled evaluations,
 * Google Calendar connection) at the provider level so it survives
 * navigating away from and back to `/feedback` within the same tab session.
 * Seeded from the mock data source; never mutates the imported arrays
 * directly. Team roster + evaluation state live in `ObjectivesSessionProvider`
 * (evaluation is now per-objective, derived from live objectives).
 */
export const FeedbackSessionProvider = ({ children }: FeedbackSessionProviderProps) => {
  const [scheduled, setScheduled] = useState<ScheduledEval[]>(() =>
    SCHEDULED_EVALUATIONS.map((s) => ({ ...s })),
  );
  const [googleConnected, setGoogleConnected] = useState(GOOGLE_CAL.connected);

  const addScheduled = (entry: ScheduledEval) => {
    setScheduled((prev) => [...prev, entry]);
  };

  const removeScheduled = (id: number) => {
    setScheduled((prev) => prev.filter((s) => s.id !== id));
  };

  const toggleGoogleConnected = () => {
    setGoogleConnected((prev) => !prev);
  };

  const contextValue = useMemo(
    () => ({
      scheduled,
      googleConnected,
      addScheduled,
      removeScheduled,
      toggleGoogleConnected,
    }),
    [scheduled, googleConnected],
  );

  return (
    <FeedbackSessionContext.Provider value={contextValue}>{children}</FeedbackSessionContext.Provider>
  );
};

export function useFeedbackSession(): FeedbackSessionContextValue {
  const ctx = useContext(FeedbackSessionContext);
  if (!ctx) {
    throw new Error("useFeedbackSession must be used within a FeedbackSessionProvider");
  }
  return ctx;
}
