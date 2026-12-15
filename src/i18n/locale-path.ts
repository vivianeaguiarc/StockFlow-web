import { type AppLocale, defaultLocale, locales } from "@/i18n/config";

function firstSegment(pathname: string): string | undefined {
  return pathname.split("/").filter(Boolean)[0];
}

function isAppLocale(value: string | undefined): value is AppLocale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}

/** Idioma do primeiro segmento do caminho, ou o padrão quando não há um conhecido. */
export function resolveLocaleFromPathname(pathname: string): AppLocale {
  const segment = firstSegment(pathname);
  return isAppLocale(segment) ? segment : defaultLocale;
}

/**
 * Remove o prefixo de idioma (`/pt-BR/products` → `/products`). O roteador do
 * next-intl adiciona o idioma sozinho: um caminho que já o tem vira
 * `/pt-BR/pt-BR/products` (404).
 */
export function stripLocalePrefix(pathname: string): string {
  const segment = firstSegment(pathname);
  if (!isAppLocale(segment)) return pathname;

  const rest = pathname.slice(pathname.indexOf(segment) + segment.length);
  return rest.startsWith("/") ? rest : `/${rest}`;
}
