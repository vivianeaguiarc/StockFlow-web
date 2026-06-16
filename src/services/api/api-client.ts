import axios, { AxiosHeaders, type AxiosInstance } from "axios";

import { env } from "@/constants/env";
import { getAccessToken } from "@/services/auth/token-storage";

import { normalizeApiError } from "./api-error";

const DEFAULT_TIMEOUT_MS = 15_000;

/**
 * Instância centralizada de HTTP para toda a camada de API.
 * - BaseURL vem de `NEXT_PUBLIC_API_URL`
 * - Timeout e headers padrão definidos aqui
 * - Estrutura pronta para interceptors (ex.: JWT, logging, etc.)
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: DEFAULT_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Interceptors “prontos para evolução”.
apiClient.interceptors.request.use((config) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    const headers = config.headers ?? new AxiosHeaders();
    headers.set("Authorization", `Bearer ${accessToken}`);
    config.headers = headers;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error)),
);
