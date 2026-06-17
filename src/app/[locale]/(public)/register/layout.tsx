import type { ReactNode } from "react";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { PublicFooterLinks } from "@/components/layout/PublicFooterLinks";
import { StockFlowLogo } from "@/components/layout/StockFlowLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Card } from "@/components/ui";
import { GuestGuard } from "@/features/auth/components/GuestGuard";

export default function RegisterLayout({ children }: { children: ReactNode }) {
  return (
    <GuestGuard>
      <div className="relative flex min-h-screen flex-col items-center justify-center bg-background p-6 sm:p-10">
        <div className="absolute right-4 top-4 flex items-center gap-2 sm:right-6 sm:top-6">
          <LanguageSwitcher compact />
          <ThemeToggle />
        </div>

        <div className="mb-8 w-full max-w-md">
          <StockFlowLogo />
        </div>

        <Card padding="lg" elevated className="w-full max-w-md ring-1 ring-border/60">
          {children}
        </Card>

        <div className="mt-6 w-full max-w-md">
          <PublicFooterLinks />
        </div>
      </div>
    </GuestGuard>
  );
}
