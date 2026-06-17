import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

import { CookieConsentBanner } from "@/components/privacy/CookieConsentBanner";
import { ServiceWorkerRegistration } from "@/components/pwa/ServiceWorkerRegistration";
import { resolveDemoAuthEnabled } from "@/constants/env.server";
import { routing } from "@/i18n/routing";
import { AuthProvider } from "@/providers/auth-provider";
import { DemoRoleProvider } from "@/providers/demo-role-provider";
import { EnvConfigProvider } from "@/providers/env-config-provider";
import { ReactQueryProvider } from "@/providers/react-query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { ToastProvider } from "@/providers/toast-provider";
import { RealtimeProvider } from "@/services/realtime/realtime-provider";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const isDemoAuthEnabled = resolveDemoAuthEnabled();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <EnvConfigProvider isDemoAuthEnabled={isDemoAuthEnabled}>
        <ThemeProvider>
          <ReactQueryProvider>
            <AuthProvider>
              <RealtimeProvider>
                <DemoRoleProvider>
                  {children}
                  <CookieConsentBanner />
                  <ToastProvider />
                  <ServiceWorkerRegistration />
                </DemoRoleProvider>
              </RealtimeProvider>
            </AuthProvider>
          </ReactQueryProvider>
        </ThemeProvider>
      </EnvConfigProvider>
    </NextIntlClientProvider>
  );
}
