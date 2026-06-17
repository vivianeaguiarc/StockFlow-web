import { type AppLocale, defaultLocale, locales } from "@/i18n/config";

export function resolveDemoLocale(locale?: string | null): AppLocale {
  if (locale && locales.includes(locale as AppLocale)) {
    return locale as AppLocale;
  }

  return defaultLocale;
}
