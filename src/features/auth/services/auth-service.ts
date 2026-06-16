import { apiClient } from "@/services/api";
import type { AuthUser, LoginRequest, LoginResponse } from "@/types";

/**
 * Serviço de autenticação (apenas comunicação com a API).
 * Não contém regra de domínio; a orquestração (state/session) fica no AuthProvider.
 */
export const authService = {
  async login(request: LoginRequest): Promise<LoginResponse> {
    // Endpoints podem variar no backend. Ajuste quando o contrato estiver fechado.
    const { data } = await apiClient.post("/auth/login", request);
    return normalizeLoginResponse(data);
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post("/auth/logout");
    } catch {
      // logout do lado do cliente deve limpar sessão mesmo se o backend falhar.
    }
  },

  async getMe(): Promise<AuthUser> {
    const { data } = await apiClient.get("/auth/me");
    return normalizeMeResponse(data);
  },
};

function normalizeLoginResponse(data: unknown): LoginResponse {
  if (!data || typeof data !== "object") {
    throw new Error("Resposta inválida do servidor ao realizar login.");
  }

  const maybe = data as {
    user?: AuthUser;
    tokens?: { accessToken?: unknown; refreshToken?: unknown };
    accessToken?: unknown;
    refreshToken?: unknown;
  };

  const user = maybe.user;

  const tokens =
    maybe.tokens ??
    ({
      accessToken: maybe.accessToken,
      refreshToken: maybe.refreshToken,
    } as LoginResponse["tokens"]);

  if (!user) {
    throw new Error("Não foi possível obter o usuário retornado pelo login.");
  }

  if (typeof tokens.accessToken !== "string" || typeof tokens.refreshToken !== "string") {
    throw new Error("Não foi possível obter tokens válidos após login.");
  }

  return { user, tokens: { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken } };
}

function normalizeMeResponse(data: unknown): AuthUser {
  if (!data || typeof data !== "object") {
    throw new Error("Resposta inválida do servidor ao consultar sessão.");
  }

  const maybe = data as { user?: AuthUser; id?: unknown; email?: unknown };

  const user = maybe.user ?? (maybe as AuthUser);

  if (!user || typeof user !== "object") {
    throw new Error("Não foi possível obter o usuário autenticado.");
  }

  if (typeof (user as AuthUser).id !== "string") {
    throw new Error("Usuário autenticado sem id válido.");
  }

  return user as AuthUser;
}
