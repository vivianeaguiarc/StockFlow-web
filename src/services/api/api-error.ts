import { sanitizeApiError } from "./sanitize-api-error";

export type NormalizedApiError = {
  message: string;
  statusCode?: number;
  code?: string;
  isCorsError?: boolean;
  isNetworkError?: boolean;
  isSessionExpired?: boolean;
  isNotFound?: boolean;
};

/**
 * Normaliza erros de API (Axios) em uma forma consistente para uso no app.
 * Delega a sanitização para evitar exposição de detalhes internos na UI.
 */
export function normalizeApiError(error: unknown): NormalizedApiError {
  return sanitizeApiError(error);
}
