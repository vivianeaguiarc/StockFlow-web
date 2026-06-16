import Link from "next/link";
import type { ReactNode } from "react";

import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function PublicFooterLinks() {
  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <Link href="/privacy-policy" className="hover:text-foreground hover:underline">
        Política de Privacidade
      </Link>
      <span aria-hidden="true">·</span>
      <Link href="/terms-of-use" className="hover:text-foreground hover:underline">
        Termos de Uso
      </Link>
    </footer>
  );
}

export function PublicLegalShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-6 py-10 sm:px-10">
        <header>
          <Link href="/login" className="text-sm font-medium text-primary hover:underline">
            ← Voltar ao login
          </Link>
        </header>

        <main className="flex-1">{children}</main>

        <PublicFooterLinks />
      </div>
    </div>
  );
}
