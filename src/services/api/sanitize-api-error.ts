import type { AxiosError } from "axios";

import type { NormalizedApiError } from "@/services/api/api-error";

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
  401: "Sua sessão expirou ou você não tem acesso. Faça login novamente.",
  403: "Você não tem permissão para realizar esta ação.",
  404: "Recurso não encontrado. Verifique as informações e tente novamente.",
  409: "Não foi possível concluir a operação devido a um conflito de dados.",
  422: "Alguns dados informados são inválidos. Revise o formulário e tente novamente.",
  429: "Muitas tentativas em sequência. Aguarde um momento e tente novamente.",
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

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

function extractRawMessage(payload: unknown): string | undefined {
  if (typeof payload === "string" && payload.trim()) {
    return payload.trim();
  }

  if (!isPlainObject(payload)) return undefined;

  const candidates = [payload.message, payload.error, payload.detail, payload.title];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate.trim();
    }
  }

  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    const first = payload.errors[0];

    if (typeof first === "string" && first.trim()) {
      return first.trim();
    }

    if (isPlainObject(first) && typeof first.message === "string" && first.message.trim()) {
      return first.message.trim();
    }
  }

  return undefined;
}

function getSafeMessageForStatus(statusCode: number, rawMessage?: string): string {
  if (statusCode >= 500) {
    return "Ops! O servidor encontrou um problema. Tente novamente mais tarde.";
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
  return "Falha de conexão. Verifique sua internet e tente novamente.";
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
  const rawMessage = extractRawMessage(payload);
  const code = maybeAxiosError?.code;
  const isCorsError = maybeAxiosError ? isLikelyCorsError(maybeAxiosError) : false;

  if (typeof statusCode === "number") {
    return {
      message: getSafeMessageForStatus(statusCode, rawMessage),
      statusCode,
      code,
      isCorsError: false,
      isNetworkError: false,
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
      message: getNetworkErrorMessage(),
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
