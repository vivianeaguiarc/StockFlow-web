import { AUTH_API_PATHS } from "@/features/auth/constants/auth-api";
import { apiClient } from "@/services/api";
import { unwrapApiData } from "@/services/api/api-response";
import { getRefreshToken } from "@/services/auth/token-storage";
import type { AuthTokens, AuthUser, LoginRequest, LoginResponse } from "@/types";
import type { components } from "@/types/api/stockflow-api";

/**
 * Serviço de autenticação (apenas comunicação com a API).
 * Contrato: POST /v1/auth/login → { email, password }
 * Response aceita tokens flat, nested em `tokens` ou envelope `data`.
 */
export const authService = {
  async login(request: LoginRequest): Promise<LoginResponse> {
    const { data } = await apiClient.post(AUTH_API_PATHS.login, request);
    return normalizeLoginResponse(data);
  },

  /**
   * Revoga o refresh token no backend (`POST /v1/auth/logout` exige o token no
   * corpo; sem ele a API responde 422 e o token seguiria válido por 7 dias).
   */
  async logout(): Promise<void> {
    const refreshToken = getRefreshToken();
    if (!refreshToken) return;

    const body: components["schemas"]["RefreshTokenRequest"] = { refreshToken };

    try {
      await apiClient.post(AUTH_API_PATHS.logout, body);
    } catch {
      // logout do lado do cliente deve limpar sessão mesmo se o backend falhar.
    }
  },

  async getMe(): Promise<AuthUser> {
    const { data } = await apiClient.get(AUTH_API_PATHS.me);
    return normalizeMeResponse(data);
  },
};

function normalizeAuthUser(value: unknown): AuthUser | null {
  if (!value || typeof value !== "object") return null;

  const maybe = value as Record<string, unknown>;
  const nestedUser = maybe.user;

  const candidate =
    nestedUser && typeof nestedUser === "object" ? (nestedUser as Record<string, unknown>) : maybe;

  const id = candidate.id ?? candidate.userId ?? candidate.sub;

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
    role: typeof candidate.role === "string" ? candidate.role : undefined,
  };
}

function extractTokens(payload: Record<string, unknown>): AuthTokens | null {
  const tokensPayload =
    payload.tokens && typeof payload.tokens === "object"
      ? (payload.tokens as Record<string, unknown>)
      : payload;

  const accessToken =
    tokensPayload.accessToken ??
    tokensPayload.access_token ??
    tokensPayload.token ??
    payload.accessToken ??
    payload.access_token;

  const refreshToken =
    tokensPayload.refreshToken ??
    tokensPayload.refresh_token ??
    payload.refreshToken ??
    payload.refresh_token;

  if (typeof accessToken !== "string" || typeof refreshToken !== "string") {
    return null;
  }

  return { accessToken, refreshToken };
}

function normalizeLoginResponse(data: unknown): LoginResponse {
  const payload = unwrapApiData(data);

  if (!payload) {
    throw new Error("Resposta inválida do servidor ao realizar login.");
  }

  const user = normalizeAuthUser(payload);
  const tokens = extractTokens(payload);

  if (!user) {
    throw new Error("Não foi possível obter o usuário retornado pelo login.");
  }

  if (!tokens) {
    throw new Error("Não foi possível obter tokens válidos após login.");
  }

  return { user, tokens };
}

function normalizeMeResponse(data: unknown): AuthUser {
  const payload = unwrapApiData(data);

  if (!payload) {
    throw new Error("Resposta inválida do servidor ao consultar sessão.");
  }

  const user = normalizeAuthUser(payload);

  if (!user) {
    throw new Error("Não foi possível obter o usuário autenticado.");
  }

  return user;
}
