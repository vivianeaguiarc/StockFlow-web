import { DEMO_SESSION_STORAGE_KEY } from "@/features/auth/constants/demo-auth";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

/**
 * Persistência da sessão demo — separada do fluxo JWT real.
 * `isDemoAuthEnabled` deve vir de `useEnvConfig()` (runtime) ou prop equivalente.
 */
export function isDemoSessionActive(isDemoAuthEnabled: boolean): boolean {
  if (!isDemoAuthEnabled) return false;

  return hasDemoSessionMarker();
}

/** Verifica apenas o marcador em localStorage (útil fora de React, ex.: interceptor 401). */
export function hasDemoSessionMarker(): boolean {
  const storage = getStorage();
  return storage?.getItem(DEMO_SESSION_STORAGE_KEY) === "true";
}

export function activateDemoSession(isDemoAuthEnabled: boolean): void {
  if (!isDemoAuthEnabled) return;

  const storage = getStorage();
  storage?.setItem(DEMO_SESSION_STORAGE_KEY, "true");
}

export function clearDemoSession(): void {
  const storage = getStorage();
  storage?.removeItem(DEMO_SESSION_STORAGE_KEY);
}
