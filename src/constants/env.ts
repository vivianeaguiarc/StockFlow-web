/**
 * Centraliza leitura de variáveis de ambiente.
 * Recomendado para manter consistência entre serviços e módulos.
 */
const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim() ?? "";

export const env = {
  apiUrl,
  isApiUrlConfigured: apiUrl.length > 0,
} as const;
