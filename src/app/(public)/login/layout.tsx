import type { ReactNode } from "react";

import { PublicFooterLinks } from "@/components/layout/PublicFooterLinks";
import { StockFlowLogo } from "@/components/layout/StockFlowLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Card } from "@/components/ui";
import { GuestGuard } from "@/features/auth/components/GuestGuard";

export default function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <GuestGuard>
      <div className="grid min-h-screen lg:grid-cols-2">
        <section
          className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex xl:p-14"
          aria-label="Apresentação do StockFlow"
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
              Gestão inteligente
            </p>
            <h1 className="mt-4 max-w-lg text-4xl font-bold tracking-tight xl:text-5xl">
              Controle total do seu estoque em um só lugar.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/85">
              Produtos, categorias e movimentações integrados em uma plataforma preparada para
              escalar com o seu negócio.
            </p>
          </div>

          <p className="relative z-10 text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} StockFlow. Todos os direitos reservados.
          </p>
        </section>

        <section className="relative flex flex-col items-center justify-center bg-background p-6 sm:p-10 lg:p-12">
          <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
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
