import { env } from "@/constants/env";
import { hasDemoSessionMarker } from "@/services/auth/demo-session";

/**
 * Indica se a flag de demo auth está habilitada no ambiente (build / Vercel).
 * Preferir `useIsDemoAuthEnabled()` em Client Components quando possível.
 */
export function isDemoAuthEnvEnabled(): boolean {
  return env.isDemoAuthEnabled;
}

/**
 * Usa dados simulados quando o modo demo está ativo na sessão.
 * Requer env habilitado + marcador de sessão demo em localStorage.
 */
export function shouldUseDemoData(isDemoAuthEnabled = isDemoAuthEnvEnabled()): boolean {
  if (!isDemoAuthEnabled) return false;
  if (typeof window === "undefined") return false;

  return hasDemoSessionMarker();
}
