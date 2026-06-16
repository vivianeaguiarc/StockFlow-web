import type { ReactNode } from "react";

import { Card } from "@/components/ui";
import { GuestGuard } from "@/features/auth/components/GuestGuard";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <GuestGuard>
      <div className="min-h-screen bg-muted/40">
        <div className="grid min-h-screen lg:grid-cols-2">
          <section
            className="relative hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex xl:p-14"
            aria-label="Apresentação do StockFlow"
          >
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/70">
                Gestão inteligente
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight xl:text-5xl">StockFlow</h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/85">
                Controle produtos, categorias e estoque em um só lugar. Simples, rápido e preparado
                para escalar com o seu negócio.
              </p>
            </div>

            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} StockFlow. Todos os direitos reservados.
            </p>
          </section>

          <section className="flex flex-col items-center justify-center p-6 sm:p-10 lg:p-12">
            <div className="mb-8 text-center lg:hidden">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">StockFlow</h1>
              <p className="mt-2 text-sm text-muted-foreground">Gestão de estoque e produtos</p>
            </div>

            <Card padding="lg" className="w-full max-w-md shadow-md">
              {children}
            </Card>
          </section>
        </div>
      </div>
    </GuestGuard>
  );
}
