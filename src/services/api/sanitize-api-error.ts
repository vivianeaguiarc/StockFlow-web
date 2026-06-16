import type { AxiosError } from "axios";

import type { NormalizedApiError } from "@/services/api/api-error";
import { extractApiErrorMessage } from "@/services/api/api-response";

const MAX_SAFE_MESSAGE_LENGTH = 240;

const INTERNAL_DETAIL_PATTERNS = [
  /stack\s*trace/i,
  /\bat\s+[\w.$]+\(/i,
  /exception/i,
  /\bsql\b/i,
  /syntax error/i,
  /internal server error/i,
  /prisma/i,
  /sequelize/i,
  /typeorm/i,
  /mongodb/i,
  /postgres/i,
  /mysql/i,
  /jwt malformed/i,
  /cannot read propert/i,
  /undefined is not/i,
  /ECONNREFUSED/i,
  /ENOTFOUND/i,
  /ETIMEDOUT/i,
  /network error/i,
  /timeout/i,
  /econnaborted/i,
];

const SAFE_STATUS_MESSAGES: Record<number, string> = {
  400: "Não foi possível processar a solicitação. Verifique os dados informados.",
  401: "Sua sessão expirou ou o token é inválido. Faça login novamente.",
  403: "Você não tem permissão para realizar esta ação.",
  404: "Recurso ou endpoint não encontrado. Verifique a URL da API e o caminho do serviço.",
  409: "Não foi possível concluir a operação devido a um conflito de dados.",
  422: "Alguns dados informados são inválidos. Revise o formulário e tente novamente.",
  429: "Muitas tentativas em sequência. Aguarde um momento e tente novamente.",
};

function truncateMessage(message: string): string {
  if (message.length <= MAX_SAFE_MESSAGE_LENGTH) return message;
  return `${message.slice(0, MAX_SAFE_MESSAGE_LENGTH - 1).trim()}…`;
}

function containsInternalDetails(message: string): boolean {
  return INTERNAL_DETAIL_PATTERNS.some((pattern) => pattern.test(message));
}

function isUserSafeMessage(message: string): boolean {
  const trimmed = message.trim();

  if (!trimmed || trimmed.length > MAX_SAFE_MESSAGE_LENGTH) return false;
  if (containsInternalDetails(trimmed)) return false;

  return true;
}

function getSafeMessageForStatus(statusCode: number, rawMessage?: string): string {
  if (statusCode >= 500) {
    return "API fora do ar ou com instabilidade. Tente novamente em instantes.";
  }

  const defaultMessage = SAFE_STATUS_MESSAGES[statusCode];

  if (defaultMessage) {
    if (statusCode === 400 || statusCode === 409 || statusCode === 422) {
      if (rawMessage && isUserSafeMessage(rawMessage)) {
        return truncateMessage(rawMessage);
      }
    }

    return defaultMessage;
  }

  if (rawMessage && isUserSafeMessage(rawMessage)) {
    return truncateMessage(rawMessage);
  }

  return "Não foi possível completar a solicitação. Verifique os dados e tente novamente.";
}

function getNetworkErrorMessage(): string {
  return "API fora do ar ou inacessível. Verifique sua conexão e se o backend está em execução.";
}

function isLikelyCorsError(error: AxiosError): boolean {
  if (error.response) return false;

  const message = error.message.toLowerCase();

  return (
    error.code === "ERR_NETWORK" ||
    message.includes("network error") ||
    message.includes("failed to fetch")
  );
}

/**
 * Remove detalhes internos de erros da API e retorna mensagens seguras para exibição na UI.
 */
export function sanitizeApiError(error: unknown): NormalizedApiError {
  const maybeAxiosError = error as AxiosError | undefined;
  const statusCode = maybeAxiosError?.response?.status;
  const payload = maybeAxiosError?.response?.data;
  const rawMessage = extractApiErrorMessage(payload);
  const code = maybeAxiosError?.code;
  const isCorsError = maybeAxiosError ? isLikelyCorsError(maybeAxiosError) : false;

  if (typeof statusCode === "number") {
    return {
      message: getSafeMessageForStatus(statusCode, rawMessage),
      statusCode,
      code,
      isCorsError: false,
      isNetworkError: false,
      isSessionExpired: statusCode === 401,
      isNotFound: statusCode === 404,
    };
  }

  if (maybeAxiosError?.code === "ECONNABORTED") {
    return {
      message: getNetworkErrorMessage(),
      code,
      isCorsError: false,
      isNetworkError: true,
    };
  }

  if (isCorsError) {
    return {
      message:
        "Erro de CORS: o navegador bloqueou a requisição à API. Verifique se o backend permite a origem do frontend.",
      code,
      isCorsError: true,
      isNetworkError: true,
    };
  }

  if (maybeAxiosError?.code === "ERR_NETWORK") {
    return {
      message: getNetworkErrorMessage(),
      code,
      isCorsError: false,
      isNetworkError: true,
    };
  }

  if (error instanceof Error) {
    if (containsInternalDetails(error.message)) {
      return { message: "Ocorreu um erro inesperado. Tente novamente." };
    }

    if (isUserSafeMessage(error.message)) {
      return { message: truncateMessage(error.message) };
    }

    return { message: "Ocorreu um erro inesperado. Tente novamente." };
  }

  return { message: "Ocorreu um erro inesperado. Tente novamente." };
}
