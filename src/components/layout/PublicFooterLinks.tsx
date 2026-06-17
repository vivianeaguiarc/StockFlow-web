import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Link } from "@/i18n/routing";

export async function PublicFooterLinks() {
  const t = await getTranslations("common");

  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <Link href="/privacy-policy" className="hover:text-foreground hover:underline">
        {t("privacyPolicy")}
      </Link>
      <span aria-hidden="true">·</span>
      <Link href="/terms-of-use" className="hover:text-foreground hover:underline">
        {t("termsOfUse")}
      </Link>
    </footer>
  );
}

export async function PublicLegalShell({ children }: { children: ReactNode }) {
  const t = await getTranslations("common");

  return (
    <div className="relative min-h-screen bg-background">
      <div className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex items-center gap-2 sm:right-6">
        <LanguageSwitcher compact />
        <ThemeToggle />
      </div>
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:gap-8 sm:px-10 sm:py-10">
        <header>
          <Link href="/login" className="text-sm font-medium text-primary hover:underline">
            {t("backToLogin")}
          </Link>
        </header>

        <main className="flex-1">{children}</main>

        <PublicFooterLinks />
      </div>
    </div>
  );
}
