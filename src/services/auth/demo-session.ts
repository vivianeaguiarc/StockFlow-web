import { env } from "@/constants/env";
import { DEMO_SESSION_STORAGE_KEY } from "@/features/auth/constants/demo-auth";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

/**
 * Persistência da sessão demo — separada do fluxo JWT real.
 * Usada somente quando `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true`.
 */
export function isDemoSessionActive(): boolean {
  if (!env.isDemoAuthEnabled) return false;

  const storage = getStorage();
  return storage?.getItem(DEMO_SESSION_STORAGE_KEY) === "true";
}

export function activateDemoSession(): void {
  if (!env.isDemoAuthEnabled) return;

  const storage = getStorage();
  storage?.setItem(DEMO_SESSION_STORAGE_KEY, "true");
}

export function clearDemoSession(): void {
  const storage = getStorage();
  storage?.removeItem(DEMO_SESSION_STORAGE_KEY);
}
