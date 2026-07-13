"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { GOOGLE_CAL, SCHEDULED_EVALUATIONS, TEAM_EVALUATIONS } from "@/lib/data/evaluations";
import type { ScheduledEval, TeamEvalStatus, TeamEvaluation } from "@/lib/types";

type FeedbackSessionContextValue = {
  team: TeamEvaluation[];
  scheduled: ScheduledEval[];
  googleConnected: boolean;
  /** Finalize a team member by index — sets status + final score. */
  finalizeMember: (index: number, score: number) => void;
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
 * Holds the leader's in-session Feedback view state (team roster, scheduled
 * evaluations, Google Calendar connection) at the provider level so it
 * survives navigating away from and back to `/feedback` within the same tab
 * session. Seeded from the mock data source; never mutates the imported
 * arrays directly.
 */
export const FeedbackSessionProvider = ({ children }: FeedbackSessionProviderProps) => {
  const [team, setTeam] = useState<TeamEvaluation[]>(() => TEAM_EVALUATIONS.map((m) => ({ ...m })));
  const [scheduled, setScheduled] = useState<ScheduledEval[]>(() =>
    SCHEDULED_EVALUATIONS.map((s) => ({ ...s })),
  );
  const [googleConnected, setGoogleConnected] = useState(GOOGLE_CAL.connected);

  const finalizeMember = (index: number, score: number) => {
    setTeam((prev) =>
      prev.map((m, i) => (i === index ? { ...m, status: "finalized" as TeamEvalStatus, score } : m)),
    );
  };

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
      team,
      scheduled,
      googleConnected,
      finalizeMember,
      addScheduled,
      removeScheduled,
      toggleGoogleConnected,
    }),
    [team, scheduled, googleConnected],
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
