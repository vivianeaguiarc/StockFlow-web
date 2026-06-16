import { clearDemoSession, hasDemoSessionMarker } from "@/services/auth/demo-session";
import { clearTokens } from "@/services/auth/token-storage";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function isLoginPath(pathname: string): boolean {
  return pathname === "/login" || pathname.startsWith("/login/");
}

function isAuthLoginRequest(url?: string): boolean {
  if (!url) return false;
  return url.includes("/auth/login");
}

/**
 * Limpa credenciais locais. Chamado no logout e em respostas 401 de sessão expirada.
 */
export function clearSession(): void {
  clearTokens();
  clearDemoSession();
}

/**
 * Redireciona para login preservando a rota atual (quando aplicável).
 */
export function redirectToLogin(): void {
  if (!isBrowser()) return;

  const { pathname, search } = window.location;

  if (isLoginPath(pathname)) return;

  const redirectTarget = `${pathname}${search}`;
  const redirectParam = encodeURIComponent(redirectTarget);

  window.location.assign(`/login?redirect=${redirectParam}`);
}

/**
 * Encerra sessão local e redireciona quando a API retorna 401 em requisição autenticada.
 */
export function handleUnauthorizedSession(requestUrl?: string): void {
  if (isAuthLoginRequest(requestUrl)) return;

  // Em modo demo, a API rejeita tokens fictícios — não encerrar a sessão local.
  if (hasDemoSessionMarker()) return;

  clearSession();
  redirectToLogin();
}
