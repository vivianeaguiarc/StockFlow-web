"use client";

import { createContext, type PropsWithChildren, useContext, useMemo } from "react";

import { env } from "@/constants/env";

export type EnvConfigContextValue = {
  isDemoAuthEnabled: boolean;
};

const EnvConfigContext = createContext<EnvConfigContextValue>({
  isDemoAuthEnabled: env.isDemoAuthEnabled,
});

export type EnvConfigProviderProps = PropsWithChildren<{
  isDemoAuthEnabled: boolean;
}>;

export function EnvConfigProvider({ isDemoAuthEnabled, children }: EnvConfigProviderProps) {
  const value = useMemo(() => ({ isDemoAuthEnabled }), [isDemoAuthEnabled]);

  return <EnvConfigContext.Provider value={value}>{children}</EnvConfigContext.Provider>;
}

export function useEnvConfig(): EnvConfigContextValue {
  return useContext(EnvConfigContext);
}

/** Atalho para verificar se o modo demo está habilitado (runtime via layout servidor). */
export function useIsDemoAuthEnabled(): boolean {
  return useEnvConfig().isDemoAuthEnabled;
}
