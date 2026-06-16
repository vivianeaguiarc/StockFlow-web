import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2 text-center sm:text-left">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Entrar no StockFlow
        </h2>
        <p className="text-sm text-muted-foreground">
          Acesse sua conta para gerenciar produtos, categorias e estoque em um só lugar.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="flex justify-center py-8">
            <Spinner label="Carregando formulário" />
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
