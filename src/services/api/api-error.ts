import type { AxiosError } from "axios";

export type NormalizedApiError = {
  message: string;
  statusCode?: number;
};

function getMessageFromUnknownPayload(payload: unknown): string | undefined {
  if (!payload || typeof payload !== "object") return undefined;

  // Tenta os formatos mais comuns retornados por APIs REST.
  const maybeMessage = (payload as { message?: unknown }).message;
  if (typeof maybeMessage === "string" && maybeMessage.trim().length > 0) {
    return maybeMessage;
  }

  const maybeError = (payload as { error?: unknown }).error;
  if (typeof maybeError === "string" && maybeError.trim().length > 0) {
    return maybeError;
  }

  return undefined;
}

/**
 * Normaliza erros de API (Axios) em uma forma consistente para uso no app.
 * - Retorna mensagem amigável
 * - Preserva statusCode quando existir
 */
export function normalizeApiError(error: unknown): NormalizedApiError {
  const maybeAxiosError = error as AxiosError | undefined;

  const statusCode = maybeAxiosError?.response?.status;
  const payload = maybeAxiosError?.response?.data;

  const apiMessage = getMessageFromUnknownPayload(payload);

  if (typeof statusCode === "number") {
    if (statusCode >= 500) {
      return {
        message: "Ops! O servidor encontrou um problema. Tente novamente mais tarde.",
        statusCode,
      };
    }

    if (statusCode === 401) {
      return {
        message: "Sua sessão expirou ou você não tem acesso. Faça login novamente.",
        statusCode,
      };
    }

    if (statusCode === 404) {
      return {
        message: "Recurso não encontrado. Verifique as informações e tente novamente.",
        statusCode,
      };
    }

    return {
      message:
        apiMessage ??
        "Não foi possível completar a solicitação. Verifique os dados e tente novamente.",
      statusCode,
    };
  }

  if (error instanceof Error) {
    return { message: error.message };
  }

  return { message: "Ocorreu um erro inesperado. Tente novamente." };
}
