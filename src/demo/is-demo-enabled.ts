import { env } from "@/constants/env";

/**
 * Indica se a flag de demo auth está habilitada no ambiente (build / Vercel).
 * Preferir `useIsDemoAuthEnabled()` em Client Components quando possível.
 */
export function isDemoAuthEnvEnabled(): boolean {
  return env.isDemoAuthEnabled;
}
