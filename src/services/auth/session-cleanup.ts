import { setNotificationScope } from "@/features/notifications/services/notification-scope";
import { clearStoredNotifications } from "@/features/notifications/services/notifications-storage";
import { clearActiveTenantId } from "@/features/tenant/services/tenant-storage";
import { locales } from "@/i18n/config";
import { resolveLocaleFromPathname, stripLocalePrefix } from "@/i18n/locale-path";
import { clearDemoSession, hasDemoSessionMarker } from "@/services/auth/demo-session";
import { clearTokens } from "@/services/auth/token-storage";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function isLoginPath(pathname: string): boolean {
  if (pathname === "/login" || pathname.startsWith("/login/")) {
    return true;
  }

  return locales.some(
    (locale) => pathname === `/${locale}/login` || pathname.startsWith(`/${locale}/login/`),
  );
}

function isAuthLoginRequest(url?: string): boolean {
  if (!url) return false;
  return url.includes("/auth/login");
}

/**
 * Limpa credenciais e dados locais da sessão (tokens, tenant e notificações).
 * Chamado no logout e em respostas 401 de sessão expirada.
 */
export function clearSession(): void {
  clearTokens();
  clearDemoSession();
  clearActiveTenantId();
  setNotificationScope(null);
  clearStoredNotifications();
}

/**
 * Redireciona para o login preservando o idioma e a rota atual.
 *
 * O `redirect` vai sem o idioma (`/products`, não `/pt-BR/products`), na mesma
 * convenção do `AuthGuard`: o login navega com o roteador do next-intl, que
 * adiciona o idioma sozinho.
 */
export function redirectToLogin(): void {
  if (!isBrowser()) return;

  const { pathname, search } = window.location;

  if (isLoginPath(pathname)) return;

  const locale = resolveLocaleFromPathname(pathname);
  const redirectParam = encodeURIComponent(`${stripLocalePrefix(pathname)}${search}`);

  // Navegação completa de propósito: chamada fora do React (interceptor do
  // Axios), descarta todo o estado em memória da sessão expirada (cache de
  // queries, contextos) em vez de depender de cada provider limpá-lo.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- ver comentário acima
  window.location.assign(`/${locale}/login?redirect=${redirectParam}`);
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
