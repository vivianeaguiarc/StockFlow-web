import Link from "next/link";

import { Card } from "@/components/ui";

export default function RegisterPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2 text-center sm:text-left">
        <p className="text-sm font-medium text-primary">Nova conta</p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Criar conta</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          O cadastro self-service será disponibilizado em uma próxima versão. Enquanto isso, use o
          login com credenciais da API ou o modo demo para explorar o sistema.
        </p>
      </header>

      <Card padding="md" className="bg-muted/30">
        <p className="text-sm text-muted-foreground">
          Para demonstração a recrutadores, utilize{" "}
          <strong className="text-foreground">Entrar em modo demo</strong> na tela de login — não é
          necessário criar conta.
        </p>
      </Card>

      <Link
        href="/login"
        className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground shadow-sm transition-all hover:bg-muted"
      >
        Voltar ao login
      </Link>
    </div>
  );
}
