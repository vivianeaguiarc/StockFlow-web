import axios, { type AxiosError, AxiosHeaders, type AxiosInstance } from "axios";

import { env } from "@/constants/env";
import { getRequestTenantId } from "@/features/tenant/services/tenant-request-context";
import { handleUnauthorizedSession } from "@/services/auth/session-cleanup";
import { getAccessToken } from "@/services/auth/token-storage";

import { normalizeApiError } from "./api-error";

const DEFAULT_TIMEOUT_MS = 15_000;

/**
 * Instância centralizada de HTTP para toda a camada de API.
 * - BaseURL vem de `NEXT_PUBLIC_API_URL`
 * - Timeout e headers padrão definidos aqui
 * - Interceptors para JWT, sanitização de erros e encerramento de sessão (401)
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: DEFAULT_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    const headers = config.headers ?? new AxiosHeaders();
    headers.set("Authorization", `Bearer ${accessToken}`);
    config.headers = headers;
  }

  const tenantId = getRequestTenantId();

  if (tenantId) {
    const headers = config.headers ?? new AxiosHeaders();
    headers.set("X-Tenant-Id", tenantId);
    config.headers = headers;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      handleUnauthorizedSession(error.config?.url);
    }

    return Promise.reject(normalizeApiError(error));
  },
);
