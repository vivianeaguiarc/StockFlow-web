import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

import { AppErrorBoundary } from "@/components/feedback/AppErrorBoundary";
import { CookieConsentBanner } from "@/components/privacy/CookieConsentBanner";
import { ServiceWorkerRegistration } from "@/components/pwa/ServiceWorkerRegistration";
import { resolveDemoAuthEnabled } from "@/constants/env.server";
import { parseThemeCookie, resolveTheme, THEME_STORAGE_KEY } from "@/constants/theme";
import { NotificationScopeSync } from "@/features/notifications/components/NotificationScopeSync";
import { TenantProvider } from "@/features/tenant/context/tenant-provider";
import { routing } from "@/i18n/routing";
import { SentryUserSync } from "@/lib/sentry/SentryUserSync";
import { AuthProvider } from "@/providers/auth-provider";
import { DataRepositoriesProvider } from "@/providers/data-repositories-provider";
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
  const cookieStore = await cookies();
  const themeCookie = parseThemeCookie(cookieStore.get(THEME_STORAGE_KEY)?.value);
  const initialTheme = themeCookie ? resolveTheme(themeCookie) : "light";

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <EnvConfigProvider isDemoAuthEnabled={isDemoAuthEnabled}>
        <ThemeProvider initialTheme={initialTheme}>
          <ReactQueryProvider>
            <AuthProvider>
              <SentryUserSync />
              <RealtimeProvider>
                <TenantProvider>
                  <DataRepositoriesProvider>
                    <NotificationScopeSync />
                    <DemoRoleProvider>
                      <AppErrorBoundary>{children}</AppErrorBoundary>
                      <CookieConsentBanner />
                      <ToastProvider />
                      <ServiceWorkerRegistration />
                    </DemoRoleProvider>
                  </DataRepositoriesProvider>
                </TenantProvider>
              </RealtimeProvider>
            </AuthProvider>
          </ReactQueryProvider>
        </ThemeProvider>
      </EnvConfigProvider>
    </NextIntlClientProvider>
  );
}
