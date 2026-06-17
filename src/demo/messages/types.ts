import type { AppLocale } from "@/i18n/config";

export type Localized<T> = Record<AppLocale, T>;

export function loc<T>(ptBR: T, enUS: T): Localized<T> {
  return { "pt-BR": ptBR, "en-US": enUS };
}

export function pickLocalized<T>(value: Localized<T>, locale: AppLocale): T {
  return value[locale] ?? value["pt-BR"];
}
