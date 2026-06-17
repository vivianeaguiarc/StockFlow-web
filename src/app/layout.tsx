import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

import { CookieConsentBanner } from "@/components/privacy/CookieConsentBanner";
import { ServiceWorkerRegistration } from "@/components/pwa/ServiceWorkerRegistration";
import { resolveDemoAuthEnabled } from "@/constants/env.server";
import { PWA_THEME_COLOR_DARK, PWA_THEME_COLOR_LIGHT } from "@/constants/pwa";
import { THEME_INIT_SCRIPT } from "@/constants/theme";
import { AuthProvider } from "@/providers/auth-provider";
import { DemoRoleProvider } from "@/providers/demo-role-provider";
import { EnvConfigProvider } from "@/providers/env-config-provider";
import { ReactQueryProvider } from "@/providers/react-query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { ToastProvider } from "@/providers/toast-provider";
import { RealtimeProvider } from "@/services/realtime/realtime-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "StockFlow",
  description: "Gestão de estoque e produtos",
  applicationName: "StockFlow",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "StockFlow",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: PWA_THEME_COLOR_LIGHT },
    { media: "(prefers-color-scheme: dark)", color: PWA_THEME_COLOR_DARK },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDemoAuthEnabled = resolveDemoAuthEnabled();

  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {/* beforeInteractive injeta no <head> antes da hidratação (anti-flash de tema) */}
        <Script
          id="stockflow-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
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
      </body>
    </html>
  );
}
