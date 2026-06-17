export const locales = ["pt-BR", "en-US"] as const;

export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "pt-BR";

export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export const localeLabels: Record<AppLocale, string> = {
  "pt-BR": "Português",
  "en-US": "English",
};
