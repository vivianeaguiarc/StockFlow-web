import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { PublicFooterLinks } from "@/components/layout/PublicFooterLinks";
import { StockFlowLogo } from "@/components/layout/StockFlowLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Card } from "@/components/ui";
import { GuestGuard } from "@/features/auth/components/GuestGuard";

export default async function LoginLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("auth");
  const tCommon = await getTranslations("common");

  return (
    <GuestGuard>
      <div className="grid min-h-screen lg:grid-cols-2">
        <section
          className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex xl:p-14"
          aria-label={t("presentationAria")}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_40%)]"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <StockFlowLogo
              className="[&_span]:text-primary-foreground [&_p]:text-primary-foreground/70"
              iconClassName="bg-white/15 text-white ring-1 ring-white/20 shadow-none"
            />
            <p className="mt-10 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/70">
              {t("marketingTagline")}
            </p>
            <h1 className="mt-4 max-w-lg text-4xl font-bold tracking-tight xl:text-5xl">
              {t("marketingTitle")}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/85">
              {t("marketingDescription")}
            </p>
          </div>

          <p className="relative z-10 text-sm text-primary-foreground/60">
            {tCommon("copyright", { year: new Date().getFullYear() })}
          </p>
        </section>

        <section className="relative flex flex-col items-center justify-center bg-background p-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-10 lg:p-12">
          <div className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] flex items-center gap-2 sm:right-6">
            <LanguageSwitcher compact />
            <ThemeToggle />
          </div>

          <div className="mb-8 w-full max-w-md lg:hidden">
            <StockFlowLogo />
          </div>

          <Card padding="lg" elevated className="w-full max-w-md ring-1 ring-border/60">
            {children}
          </Card>

          <div className="mt-6 w-full max-w-md">
            <PublicFooterLinks />
          </div>
        </section>
      </div>
    </GuestGuard>
  );
}
