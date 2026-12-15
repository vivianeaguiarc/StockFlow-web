import axios from "axios";
import { z } from "zod";

import { API_PATHS } from "@/constants/api-paths";
import { env } from "@/constants/env";
import { getAccessToken, getRefreshToken, setTokens } from "@/services/auth/token-storage";
import type { components } from "@/types/api/stockflow-api";

const REFRESH_TIMEOUT_MS = 15_000;

const refreshResponseSchema = z.object({
  data: z.object({
    accessToken: z.string().min(1),
    refreshToken: z.string().min(1),
  }),
}) satisfies z.ZodType<Pick<components["schemas"]["RefreshTokenResponse"], "data">>;

let inFlight: Promise<string> | null = null;

async function requestNewTokens(refreshToken: string): Promise<string> {
  const body: components["schemas"]["RefreshTokenRequest"] = { refreshToken };

  // Cliente sem interceptors: um 401 aqui não pode disparar outro refresh.
  const { data } = await axios.post(`${env.apiUrl}${API_PATHS.auth.refresh}`, body, {
    timeout: REFRESH_TIMEOUT_MS,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
  });

  const result = refreshResponseSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      `Resposta de refresh fora do contrato da API: ${z.prettifyError(result.error)}`,
    );
  }

  setTokens(result.data.data);
  return result.data.data.accessToken;
}

/**
 * Troca o refresh token por um novo par e devolve o access token novo.
 *
 * O backend faz rotação: cada refresh revoga o token usado, e reapresentá-lo
 * responde 401. Por isso as chamadas simultâneas compartilham uma única
 * requisição (single-flight); a segunda leva do mesmo token derrubaria a sessão.
 *
 * Outra aba pode ter rotacionado o token no meio do caminho (o `localStorage`
 * é compartilhado). Se o refresh falhar e o token guardado já for outro, a
 * outra aba venceu: usamos o par que ela gravou em vez de encerrar a sessão.
 */
export function refreshAccessToken(): Promise<string> {
  if (inFlight) return inFlight;

  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return Promise.reject(new Error("Sem refresh token para renovar a sessão."));
  }

  inFlight = requestNewTokens(refreshToken)
    .catch((error: unknown) => {
      const accessToken = getAccessToken();
      const current = getRefreshToken();
      if (accessToken && current && current !== refreshToken) {
        return accessToken;
      }
      throw error;
    })
    .finally(() => {
      inFlight = null;
    });

  return inFlight;
}
