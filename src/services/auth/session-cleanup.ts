import { setNotificationScope } from "@/features/notifications/services/notification-scope";
import { clearStoredNotifications } from "@/features/notifications/services/notifications-storage";
import { setRequestTenantId } from "@/features/tenant/services/tenant-request-context";
import { clearActiveTenantId } from "@/features/tenant/services/tenant-storage";
import { type AppLocale, defaultLocale, locales } from "@/i18n/config";
import { clearDemoSession, hasDemoSessionMarker } from "@/services/auth/demo-session";
import { clearTokens } from "@/services/auth/token-storage";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function resolveLocaleFromPathname(pathname: string): AppLocale {
  const segment = pathname.split("/").filter(Boolean)[0];

  if (segment && locales.includes(segment as AppLocale)) {
    return segment as AppLocale;
  }

  return defaultLocale;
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
  setRequestTenantId(null);
  setNotificationScope(null);
  clearStoredNotifications();
}

/**
 * Redireciona para login preservando locale e a rota atual (quando aplicável).
 */
export function redirectToLogin(): void {
  if (!isBrowser()) return;

  const { pathname, search } = window.location;

  if (isLoginPath(pathname)) return;

  const locale = resolveLocaleFromPathname(pathname);
  const redirectTarget = `${pathname}${search}`;
  const redirectParam = encodeURIComponent(redirectTarget);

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
