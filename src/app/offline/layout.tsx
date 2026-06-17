import { cookies } from "next/headers";
import { NextIntlClientProvider } from "next-intl";

import { type AppLocale, defaultLocale, LOCALE_COOKIE_NAME, locales } from "@/i18n/config";

function resolveLocale(value: string | undefined): AppLocale {
  if (value && locales.includes(value as AppLocale)) {
    return value as AppLocale;
  }

  return defaultLocale;
}

export default async function OfflineLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
  const messages = (await import(`@/i18n/messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
