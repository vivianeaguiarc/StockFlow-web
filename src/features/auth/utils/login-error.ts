import type { NormalizedApiError } from "@/services/api";

export function getLoginErrorMessage(error: NormalizedApiError): string {
  const { statusCode, message } = error;

  if (statusCode === 401 || statusCode === 400) {
    return "E-mail ou senha incorretos. Verifique suas credenciais.";
  }

  if (statusCode && statusCode >= 500) {
    return "Servidor indisponível. Tente novamente em instantes.";
  }

  if (!statusCode) {
    const normalized = message.toLowerCase();

    if (
      normalized.includes("network") ||
      normalized.includes("timeout") ||
      normalized.includes("econnaborted")
    ) {
      return "Falha de conexão. Verifique sua internet e tente novamente.";
    }
  }

  return message || "Ocorreu um erro inesperado. Tente novamente.";
}
