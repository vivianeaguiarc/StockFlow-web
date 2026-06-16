import { EmptyState } from "@/components/ui";

export type ComingSoonPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ComingSoonPage({ eyebrow, title, description }: ComingSoonPageProps) {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2 border-b border-border/70 pb-6">
        <p className="text-sm font-medium text-primary">{eyebrow}</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>
      </header>

      <EmptyState
        title="Em desenvolvimento"
        description="Esta área será disponibilizada em uma próxima versão do StockFlow."
      />
    </div>
  );
}
