"use client";

import { StockFlowLogo } from "@/components/layout/StockFlowLogo";
import { Button } from "@/components/ui";

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-4 py-12">
      <StockFlowLogo showText />

      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 text-center shadow-sm">
        <p className="text-sm font-medium text-primary">Sem conexão</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          Você está offline
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Não foi possível carregar esta página. Verifique sua internet e tente novamente. Dados
          autenticados e da API não ficam disponíveis offline por segurança.
        </p>

        <Button type="button" className="mt-6 w-full" onClick={() => window.location.reload()}>
          Tentar novamente
        </Button>
      </div>
    </main>
  );
}
