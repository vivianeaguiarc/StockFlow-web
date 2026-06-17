import { getTranslations } from "next-intl/server";

import { Card } from "@/components/ui";
import { Link } from "@/i18n/routing";

export default async function RegisterPage() {
  const t = await getTranslations("auth");

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2 text-center sm:text-left">
        <p className="text-sm font-medium text-primary">{t("registerTitle")}</p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          {t("registerHeading")}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("registerDescription")}</p>
      </header>

      <Card padding="md" className="bg-muted/30">
        <p className="text-sm text-muted-foreground">
          {t.rich("registerDemoHint", {
            strong: (chunks) => <strong>{chunks}</strong>,
          })}
        </p>
      </Card>

      <Link
        href="/login"
        className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground shadow-sm transition-all hover:bg-muted"
      >
        {t("registerBack")}
      </Link>
    </div>
  );
}
