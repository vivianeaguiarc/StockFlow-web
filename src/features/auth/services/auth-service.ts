import { AUTH_API_PATHS } from "@/features/auth/constants/auth-api";
import { apiClient } from "@/services/api";
import type { AuthUser, LoginRequest, LoginResponse } from "@/types";

/**
 * Serviço de autenticação (apenas comunicação com a API).
 * Não contém regra de domínio; a orquestração (state/session) fica no AuthProvider.
 */
export const authService = {
  async login(request: LoginRequest): Promise<LoginResponse> {
    const { data } = await apiClient.post(AUTH_API_PATHS.login, request);
    return normalizeLoginResponse(data);
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(AUTH_API_PATHS.logout);
    } catch {
      // logout do lado do cliente deve limpar sessão mesmo se o backend falhar.
    }
  },

  async getMe(): Promise<AuthUser> {
    const { data } = await apiClient.get(AUTH_API_PATHS.me);
    return normalizeMeResponse(data);
  },
};

function unwrapPayload(data: unknown): Record<string, unknown> | null {
  if (!data || typeof data !== "object") return null;

  const record = data as Record<string, unknown>;

  if (record.data && typeof record.data === "object" && !Array.isArray(record.data)) {
    return record.data as Record<string, unknown>;
  }

  return record;
}

function normalizeAuthUser(value: unknown): AuthUser | null {
  if (!value || typeof value !== "object") return null;

  const maybe = value as Record<string, unknown>;
  const nestedUser = maybe.user;

  const candidate =
    nestedUser && typeof nestedUser === "object" ? (nestedUser as Record<string, unknown>) : maybe;

  const id = candidate.id;

  if (typeof id !== "string" && typeof id !== "number") {
    return null;
  }

  return {
    id: String(id),
    email: typeof candidate.email === "string" ? candidate.email : undefined,
    name:
      typeof candidate.name === "string"
        ? candidate.name
        : typeof candidate.fullName === "string"
          ? candidate.fullName
          : undefined,
  };
}

function normalizeLoginResponse(data: unknown): LoginResponse {
  const payload = unwrapPayload(data);

  if (!payload) {
    throw new Error("Resposta inválida do servidor ao realizar login.");
  }

  const user = normalizeAuthUser(payload);

  const tokensPayload =
    payload.tokens && typeof payload.tokens === "object"
      ? (payload.tokens as Record<string, unknown>)
      : payload;

  const accessToken = tokensPayload.accessToken;
  const refreshToken = tokensPayload.refreshToken;

  if (!user) {
    throw new Error("Não foi possível obter o usuário retornado pelo login.");
  }

  if (typeof accessToken !== "string" || typeof refreshToken !== "string") {
    throw new Error("Não foi possível obter tokens válidos após login.");
  }

  return {
    user,
    tokens: { accessToken, refreshToken },
  };
}

function normalizeMeResponse(data: unknown): AuthUser {
  const payload = unwrapPayload(data);

  if (!payload) {
    throw new Error("Resposta inválida do servidor ao consultar sessão.");
  }

  const user = normalizeAuthUser(payload);

  if (!user) {
    throw new Error("Não foi possível obter o usuário autenticado.");
  }

  return user;
}
