"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { OBJECTIVES, PERIOD, PERIODS, MISSION_STATEMENTS } from "@/lib/data/objectives";
import { nextObjectiveId, nextPeriodLabel } from "@/lib/data/objective-status";
import type { Objective } from "@/lib/types";

type ObjectivesSessionContextValue = {
  objectives: Objective[];
  /** The currently open half-year — always `periods[0]`. */
  period: string;
  /** All half-years that exist, newest first. */
  periods: string[];
  missionStatements: Record<string, string>;
  /** Employee adds their own personal objective (capped by caller). */
  addPersonalObjective: (owner: string, ownerInitials: string, input: { title: string; description: string }) => void;
  /** Manager assigns a new org objective to a team member (capped by caller). */
  addOrganizationObjective: (
    owner: string,
    ownerInitials: string,
    input: { title: string; description: string },
  ) => void;
  /** Owner updates their self-assessment — only valid while unlocked. */
  setSelfAssessment: (id: number, input: { selfPercent: number; selfReport: string }) => void;
  /** Manager evaluates an objective — this is what locks the self-assessment. */
  setManagerEvaluation: (id: number, input: { managerPercent: number; managerComment: string }) => void;
  setMissionStatement: (period: string, ownerName: string, text: string) => void;
  /** Opens a new half-year: prepends the next period label and makes it current. */
  startNewPeriod: () => void;
};

const ObjectivesSessionContext = createContext<ObjectivesSessionContextValue | undefined>(undefined);

type ObjectivesSessionProviderProps = {
  children: React.ReactNode;
};

/**
 * Holds the session's objectives + half-year period state so mutations
 * (self-assessment, manager evaluation, new personal/org objectives, opening
 * a new half-year) are visible everywhere at once — e.g. a manager's
 * evaluation on Feedback immediately locks that objective's self-assessment
 * on My Objectives. Seeded from the mock data source; never mutates the
 * imported arrays directly (same pattern as `FeedbackSessionProvider`).
 */
export const ObjectivesSessionProvider = ({ children }: ObjectivesSessionProviderProps) => {
  const [objectives, setObjectives] = useState<Objective[]>(() => OBJECTIVES.map((o) => ({ ...o })));
  const [periods, setPeriods] = useState<string[]>(() => [...PERIODS]);
  const [missionStatements, setMissionStatements] = useState<Record<string, string>>(() => ({
    ...MISSION_STATEMENTS,
  }));
  const period = periods[0] ?? PERIOD;

  const addPersonalObjective: ObjectivesSessionContextValue["addPersonalObjective"] = (
    owner,
    ownerInitials,
    { title, description },
  ) => {
    setObjectives((prev) => [
      ...prev,
      {
        id: nextObjectiveId(prev),
        title,
        owner,
        ownerInitials,
        category: "personal",
        period,
        description,
        selfPercent: 0,
        selfReport: "",
        managerPercent: null,
        managerComment: "",
        evidence: [],
      },
    ]);
  };

  const addOrganizationObjective: ObjectivesSessionContextValue["addOrganizationObjective"] = (
    owner,
    ownerInitials,
    { title, description },
  ) => {
    setObjectives((prev) => [
      ...prev,
      {
        id: nextObjectiveId(prev),
        title,
        owner,
        ownerInitials,
        category: "organization",
        period,
        description,
        selfPercent: 0,
        selfReport: "",
        managerPercent: null,
        managerComment: "",
        evidence: [],
      },
    ]);
  };

  const setSelfAssessment: ObjectivesSessionContextValue["setSelfAssessment"] = (id, { selfPercent, selfReport }) => {
    setObjectives((prev) => prev.map((o) => (o.id === id ? { ...o, selfPercent, selfReport } : o)));
  };

  const setManagerEvaluation: ObjectivesSessionContextValue["setManagerEvaluation"] = (
    id,
    { managerPercent, managerComment },
  ) => {
    setObjectives((prev) => prev.map((o) => (o.id === id ? { ...o, managerPercent, managerComment } : o)));
  };

  const setMissionStatement: ObjectivesSessionContextValue["setMissionStatement"] = (periodKey, ownerName, text) => {
    setMissionStatements((prev) => ({ ...prev, [`${periodKey}|${ownerName}`]: text }));
  };

  const startNewPeriod = () => {
    setPeriods((prev) => [nextPeriodLabel(prev[0] ?? PERIOD), ...prev]);
  };

  const contextValue = useMemo(
    () => ({
      objectives,
      period,
      periods,
      missionStatements,
      addPersonalObjective,
      addOrganizationObjective,
      setSelfAssessment,
      setManagerEvaluation,
      setMissionStatement,
      startNewPeriod,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mutator closures are recreated each render; only the data they close over should trigger a new context value.
    [objectives, period, periods, missionStatements],
  );

  return (
    <ObjectivesSessionContext.Provider value={contextValue}>{children}</ObjectivesSessionContext.Provider>
  );
};

export function useObjectivesSession(): ObjectivesSessionContextValue {
  const ctx = useContext(ObjectivesSessionContext);
  if (!ctx) {
    throw new Error("useObjectivesSession must be used within an ObjectivesSessionProvider");
  }
  return ctx;
}
