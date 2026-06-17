import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex max-w-lg flex-col gap-2">
        <p className="text-sm font-medium text-primary">404</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Página não encontrada
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          O recurso solicitado não existe ou foi movido. Verifique o endereço ou volte ao painel.
        </p>
      </div>

      <Link
        href="/pt-BR/dashboard"
        className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Ir para o dashboard
      </Link>
    </div>
  );
}
