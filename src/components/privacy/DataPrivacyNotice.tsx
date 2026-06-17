import { getTranslations } from "next-intl/server";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { Link } from "@/i18n/routing";
import { cn } from "@/utils/cn";

export type DataPrivacyNoticeProps = {
  className?: string;
  compact?: boolean;
};

export async function DataPrivacyNotice({ className, compact = false }: DataPrivacyNoticeProps) {
  const t = await getTranslations("privacyNotice");
  const tCommon = await getTranslations("common");

  if (compact) {
    return (
      <aside
        className={cn(
          "rounded-lg border border-border/70 bg-muted/20 p-4 text-sm leading-relaxed text-muted-foreground",
          className,
        )}
      >
        <p className="font-medium text-foreground">{t("title")}</p>
        <p className="mt-2">
          {t("compact")}{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {tCommon("privacyPolicy")}
          </Link>
          .
        </p>
      </aside>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("subtitle")}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h3 className="font-semibold text-foreground">{t("dataUsedTitle")}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>{t("dataUsedItem1")}</li>
            <li>{t("dataUsedItem2")}</li>
            <li>{t("dataUsedItem3")}</li>
            <li>{t("dataUsedItem4")}</li>
          </ul>
        </section>

        <section>
          <h3 className="font-semibold text-foreground">{t("purposeTitle")}</h3>
          <p className="mt-2">{t("purposeBody")}</p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground">{t("securityTitle")}</h3>
          <p className="mt-2">{t("securityBody")}</p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground">{t("rightsTitle")}</h3>
          <p className="mt-2">
            {t("rightsBody")}{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {tCommon("privacyPolicy")}
            </Link>
            .
          </p>
        </section>
      </CardContent>
    </Card>
  );
}
