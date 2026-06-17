import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies, headers } from "next/headers";

import { PWA_THEME_COLOR_DARK, PWA_THEME_COLOR_LIGHT } from "@/constants/pwa";
import { parseThemeCookie, THEME_STORAGE_KEY } from "@/constants/theme";
import { defaultLocale } from "@/i18n/config";
import { cn } from "@/utils/cn";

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
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerStore = await headers();
  const cookieStore = await cookies();
  const locale = headerStore.get("x-next-intl-locale") ?? defaultLocale;
  const themePreference = parseThemeCookie(cookieStore.get(THEME_STORAGE_KEY)?.value);

  return (
    <html
      lang={locale}
      className={cn(
        geistSans.variable,
        geistMono.variable,
        "h-full antialiased",
        themePreference === "dark" && "dark",
        themePreference === "light" && "light",
      )}
      suppressHydrationWarning
      data-theme={themePreference ?? "system"}
    >
      <body
        className="flex min-h-full w-full max-w-full flex-col overflow-x-clip bg-background text-foreground"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
