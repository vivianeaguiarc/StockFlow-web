"use client";

import type { PropsWithChildren } from "react";
import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

import { useSession } from "@/features/auth/hooks/use-session";
import type { AppRole } from "@/features/auth/types/roles";
import { APP_ROLES } from "@/features/auth/types/roles";

export const DEMO_ROLE_STORAGE_KEY = "stockflow_demo_role";

export type DemoRoleContextValue = {
  demoRole: AppRole | null;
  setDemoRole: (role: AppRole) => void;
};

const DemoRoleContext = createContext<DemoRoleContextValue | null>(null);

function readStoredDemoRole(): AppRole {
  if (typeof window === "undefined") return "ADMIN";

  const raw = window.localStorage.getItem(DEMO_ROLE_STORAGE_KEY);
  if (raw && (APP_ROLES as readonly string[]).includes(raw)) {
    return raw as AppRole;
  }

  return "ADMIN";
}

export function DemoRoleProvider({ children }: PropsWithChildren) {
  const { isDemoMode } = useSession();
  const [demoRole, setDemoRoleState] = useState<AppRole>(readStoredDemoRole);

  const setDemoRole = useCallback((role: AppRole) => {
    window.localStorage.setItem(DEMO_ROLE_STORAGE_KEY, role);
    setDemoRoleState(role);
  }, []);

  const value = useMemo<DemoRoleContextValue>(
    () => ({
      demoRole: isDemoMode ? demoRole : null,
      setDemoRole,
    }),
    [demoRole, isDemoMode, setDemoRole],
  );

  return <DemoRoleContext.Provider value={value}>{children}</DemoRoleContext.Provider>;
}

export function useDemoRole() {
  const ctx = useContext(DemoRoleContext);
  if (!ctx) {
    throw new Error("useDemoRole deve ser usado dentro de DemoRoleProvider.");
  }
  return ctx;
}
