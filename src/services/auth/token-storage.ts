import type { AuthTokens } from "@/types";

const STORAGE_KEYS = {
  accessToken: "stockflow_accessToken",
  refreshToken: "stockflow_refreshToken",
} as const;

/**
 * Persistência de tokens JWT em `localStorage`.
 *
 * Riscos de segurança (OWASP):
 * - Qualquer script na mesma origem (ex.: XSS) pode ler `localStorage`.
 * - Tokens permanecem após fechar a aba até logout ou expiração.
 * - Não há proteção HttpOnly como em cookies seguros.
 *
 * Evolução recomendada:
 * - Migrar para cookies `HttpOnly`, `Secure` e `SameSite=Strict/Lax`.
 * - Manter access token apenas em memória quando possível.
 *
 * A renovação (com rotação no backend) fica em `token-refresh.ts`.
 *
 * Regras deste módulo:
 * - Nunca registrar tokens em `console.log` ou ferramentas de analytics.
 * - Sempre chamar `clearTokens()` no logout e em sessão inválida (401).
 */
function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

export function getAccessToken(): string | null {
  const storage = getStorage();
  return storage?.getItem(STORAGE_KEYS.accessToken) ?? null;
}

export function getRefreshToken(): string | null {
  const storage = getStorage();
  return storage?.getItem(STORAGE_KEYS.refreshToken) ?? null;
}

export function setTokens(tokens: AuthTokens): void {
  const storage = getStorage();
  if (!storage) return;

  storage.setItem(STORAGE_KEYS.accessToken, tokens.accessToken);
  storage.setItem(STORAGE_KEYS.refreshToken, tokens.refreshToken);
}

export function clearTokens(): void {
  const storage = getStorage();
  if (!storage) return;

  storage.removeItem(STORAGE_KEYS.accessToken);
  storage.removeItem(STORAGE_KEYS.refreshToken);
}
