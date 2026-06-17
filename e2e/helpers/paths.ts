import { E2E_DEFAULT_LOCALE } from "../constants";

/**
 * Prefixa rotas com o locale dos testes (ex.: `/login` → `/pt-BR/login`).
 */
export function localePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const localePrefix = `/${E2E_DEFAULT_LOCALE}`;

  if (normalized === localePrefix || normalized.startsWith(`${localePrefix}/`)) {
    return normalized;
  }

  return `${localePrefix}${normalized}`;
}

/** Regex para assert de URL com locale (ex.: `/pt-BR/dashboard`). */
export function localePathPattern(path: string): RegExp {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(`${E2E_DEFAULT_LOCALE}${escaped}$`);
}
