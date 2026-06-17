import { parseDemoAuthFlag } from "@/constants/env.shared";

/**
 * Centraliza leitura de variáveis de ambiente no bundle cliente (build-time).
 * Para demo auth em produção, prefira `EnvConfigProvider` + `useEnvConfig()`.
 */
const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim() ?? "";
const wsUrl = process.env.NEXT_PUBLIC_WS_URL?.trim() ?? "";

const isDemoAuthFromPublic = parseDemoAuthFlag(process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH);

/** Fallback local quando NEXT_PUBLIC não está no bundle (dev). Produção: use EnvConfigProvider. */
const isDemoAuthDevFallback =
  process.env.NODE_ENV === "development" &&
  !isDemoAuthFromPublic &&
  parseDemoAuthFlag(process.env.ENABLE_DEMO_AUTH);

export const env = {
  apiUrl,
  isApiUrlConfigured: apiUrl.length > 0,
  wsUrl,
  isWsUrlConfigured: wsUrl.length > 0,
  isDemoAuthEnabled: isDemoAuthFromPublic || isDemoAuthDevFallback,
} as const;
