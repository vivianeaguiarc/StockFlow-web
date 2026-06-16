/**
 * Centraliza leitura de variáveis de ambiente.
 * Recomendado para manter consistência entre serviços e módulos.
 */
const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim() ?? "";

/** Apenas desenvolvimento/apresentação — nunca `true` em produção. */
const isDemoAuthEnabled = process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH === "true";

export const env = {
  apiUrl,
  isApiUrlConfigured: apiUrl.length > 0,
  isDemoAuthEnabled,
} as const;
