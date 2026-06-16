/**
 * Centraliza leitura de variáveis de ambiente.
 * Recomendado para manter consistência entre serviços e módulos.
 */
export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
} as const;
