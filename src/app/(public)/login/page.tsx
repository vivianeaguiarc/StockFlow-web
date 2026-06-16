import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2 text-center sm:text-left">
        <p className="text-sm font-medium text-primary">Acesso seguro</p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Entrar no StockFlow
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Use suas credenciais para acessar o painel e gerenciar produtos, categorias e estoque.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center gap-3 py-10">
            <Spinner size="lg" label="Carregando formulário" />
            <p className="text-sm text-muted-foreground">Preparando formulário...</p>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
