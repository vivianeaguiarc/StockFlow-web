import { getTranslations } from "next-intl/server";

import { EmptyState } from "@/components/ui";

export type ComingSoonPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export async function ComingSoonPage({ eyebrow, title, description }: ComingSoonPageProps) {
  const t = await getTranslations("common");

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2 border-b border-border/70 pb-6">
        <p className="text-sm font-medium text-primary">{eyebrow}</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>
      </header>

      <EmptyState title={t("comingSoonTitle")} description={t("comingSoonDescription")} />
    </div>
  );
}
