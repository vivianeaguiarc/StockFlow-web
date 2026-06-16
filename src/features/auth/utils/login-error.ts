import { env } from "@/constants/env";
import type { NormalizedApiError } from "@/services/api";

function isInvalidCredentialsError(error: NormalizedApiError): boolean {
  if (error.statusCode !== 401) return false;

  const message = error.message.toLowerCase();

  return (
    message.includes("invalid credentials") ||
    message.includes("credenciais") ||
    message.includes("incorret") ||
    message.includes("wrong password") ||
    message.includes("senha")
  );
}

export function getLoginErrorMessage(error: NormalizedApiError): string {
  if (!env.isApiUrlConfigured) {
    return "NEXT_PUBLIC_API_URL não está configurada. Crie o arquivo .env.local com a URL da API (ex.: https://stockflow-api-l4x4.onrender.com/api) e reinicie o servidor de desenvolvimento.";
  }

  if (error.isCorsError) {
    return "Erro de CORS: o navegador bloqueou a requisição à API. Verifique se o backend permite a origem http://localhost:3000.";
  }

  if (error.isNetworkError || error.code === "ECONNABORTED" || error.code === "ERR_NETWORK") {
    return "API fora do ar ou inacessível. Verifique sua conexão e se o backend Render está ativo.";
  }

  if (error.isNotFound || error.statusCode === 404) {
    return "Endpoint de autenticação não encontrado. Confira se NEXT_PUBLIC_API_URL termina em /api (ex.: .../api) e não duplica /api no path.";
  }

  if (error.statusCode === 429) {
    return "Muitas tentativas de login. Aguarde alguns instantes e tente novamente.";
  }

  if (isInvalidCredentialsError(error)) {
    return "E-mail ou senha incorretos. Verifique suas credenciais.";
  }

  if (error.statusCode === 401) {
    return "Não foi possível autenticar. Verifique e-mail e senha ou se o token da API expirou.";
  }

  if (error.statusCode === 422) {
    return error.message || "Dados de login inválidos. Verifique o e-mail e a senha informados.";
  }

  if (error.statusCode && error.statusCode >= 500) {
    return "API fora do ar ou com instabilidade. Tente novamente em instantes.";
  }

  if (!error.statusCode) {
    const normalized = error.message.toLowerCase();

    if (
      normalized.includes("network") ||
      normalized.includes("timeout") ||
      normalized.includes("econnaborted") ||
      normalized.includes("failed to fetch")
    ) {
      return "API fora do ar ou inacessível. Verifique sua conexão e se o backend está em execução.";
    }

    if (
      normalized.includes("resposta inválida") ||
      normalized.includes("tokens válidos") ||
      normalized.includes("usuário retornado")
    ) {
      return "Resposta inesperada da API de login. O formato retornado pelo backend não corresponde ao esperado pelo frontend.";
    }
  }

  return error.message || "Ocorreu um erro inesperado. Tente novamente.";
}
