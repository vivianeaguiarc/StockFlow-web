import type { AuthTokens, AuthUser } from "@/types";

/**
 * Credenciais de demonstração — apenas para desenvolvimento local e apresentações.
 * Não habilitar em produção (`NEXT_PUBLIC_ENABLE_DEMO_AUTH` deve ser `false`).
 */
export const DEMO_USER: AuthUser = {
  id: "demo-user",
  name: "Usuário Demo",
  email: "demo@stockflow.com",
  role: "ADMIN",
};

export const DEMO_TOKENS: AuthTokens = {
  accessToken: "demo-access-token",
  refreshToken: "demo-refresh-token",
};

export const DEMO_SESSION_STORAGE_KEY = "stockflow_demo_session";
