import axios, {
  type AxiosError,
  AxiosHeaders,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";

import { API_PATHS } from "@/constants/api-paths";
import { env } from "@/constants/env";
import { hasDemoSessionMarker } from "@/services/auth/demo-session";
import { handleUnauthorizedSession } from "@/services/auth/session-cleanup";
import { refreshAccessToken } from "@/services/auth/token-refresh";
import { getAccessToken, getRefreshToken } from "@/services/auth/token-storage";

import { normalizeApiError } from "./api-error";

const DEFAULT_TIMEOUT_MS = 15_000;

/** Rotas de autenticação: um 401 nelas é resposta da própria rota, não token vencido. */
const AUTH_ENDPOINTS: string[] = [
  API_PATHS.auth.login,
  API_PATHS.auth.logout,
  API_PATHS.auth.refresh,
  API_PATHS.auth.register,
];

type RetriableRequestConfig = InternalAxiosRequestConfig & { _retriedAfterRefresh?: boolean };

/**
 * Instância centralizada de HTTP para toda a camada de API.
 * - BaseURL vem de `NEXT_PUBLIC_API_URL`
 * - Timeout e headers padrão definidos aqui
 * - Interceptors para JWT, renovação de sessão (401 → refresh → nova tentativa),
 *   sanitização de erros e encerramento de sessão
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: DEFAULT_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

function setAuthorization(config: InternalAxiosRequestConfig, accessToken: string): void {
  const headers = config.headers ?? new AxiosHeaders();
  headers.set("Authorization", `Bearer ${accessToken}`);
  config.headers = headers;
}

function canRefresh(config: RetriableRequestConfig | undefined): config is RetriableRequestConfig {
  if (!config || config._retriedAfterRefresh) return false;
  if (config.url && AUTH_ENDPOINTS.some((path) => config.url?.startsWith(path))) return false;
  // Em modo demo os tokens são fictícios; a sessão local não depende da API.
  if (hasDemoSessionMarker()) return false;
  return Boolean(getRefreshToken());
}

apiClient.interceptors.request.use((config) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    setAuthorization(config, accessToken);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetriableRequestConfig | undefined;

    if (error.response?.status === 401 && canRefresh(config)) {
      config._retriedAfterRefresh = true;

      let accessToken: string;
      try {
        accessToken = await refreshAccessToken();
      } catch {
        handleUnauthorizedSession(config.url);
        return Promise.reject(normalizeApiError(error));
      }

      // O interceptor de requisição relê o token do storage na nova tentativa;
      // definir aqui também deixa a intenção explícita e não depende disso.
      setAuthorization(config, accessToken);
      return apiClient.request(config);
    }

    if (error.response?.status === 401) {
      handleUnauthorizedSession(config?.url);
    }

    return Promise.reject(normalizeApiError(error));
  },
);
