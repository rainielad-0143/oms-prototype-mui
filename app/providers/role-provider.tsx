"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Role } from "@/lib/types";

const STORAGE_KEY = "titan-role";
const DEFAULT_ROLE: Role = "employee";

type RoleContextValue = {
  role: Role;
  setRole: (role: Role) => void;
  /** False until the persisted role has been read from localStorage — role
   * guards must not evaluate before this flips true, or they'll act on the
   * default "employee" role and bounce a leader on hard refresh. */
  hydrated: boolean;
};

const RoleContext = createContext<RoleContextValue | undefined>(undefined);

type RoleProviderProps = {
  children: React.ReactNode;
};

export const RoleProvider = ({ children }: RoleProviderProps) => {
  // Default on server + first client render; real persisted value applied
  // in useEffect to avoid a hydration mismatch.
  const [role, setRoleState] = useState<Role>(DEFAULT_ROLE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "employee" || stored === "leader") {
        // Intentional: syncing React state from an external, browser-only
        // source (localStorage) after mount is the standard way to avoid an
        // SSR/CSR hydration mismatch — this effect *is* the synchronization,
        // not a derived-state anti-pattern.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRoleState(stored);
      }
    } catch {
      // localStorage unavailable (e.g. private mode) — keep default.
    } finally {
      setHydrated(true);
    }
  }, []);

  const setRole = (next: Role) => {
    setRoleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore persistence failure
    }
  };

  const contextValue = useMemo(() => ({ role, setRole, hydrated }), [role, hydrated]);

  return <RoleContext.Provider value={contextValue}>{children}</RoleContext.Provider>;
};

export function useRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return ctx;
}
