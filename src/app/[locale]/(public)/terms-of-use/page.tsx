import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PublicLegalShell } from "@/components/layout/PublicFooterLinks";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal.terms");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function TermsOfUsePage() {
  const t = await getTranslations("legal.terms");

  return (
    <PublicLegalShell>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h1>
          <p className="text-sm text-muted-foreground">{t("updatedAt")}</p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>{t("cardTitle")}</CardTitle>
            <CardDescription>{t("cardDescription")}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="font-semibold text-foreground">{t("section1Title")}</h2>
              <p className="mt-2">{t("section1Body")}</p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">{t("section2Title")}</h2>
              <p className="mt-2">{t("section2Body")}</p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">{t("section3Title")}</h2>
              <p className="mt-2">{t("section3Body")}</p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">{t("section4Title")}</h2>
              <p className="mt-2">{t("section4Body")}</p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">{t("section5Title")}</h2>
              <p className="mt-2">{t("section5Body")}</p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">{t("section6Title")}</h2>
              <p className="mt-2">{t("section6Body")}</p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">{t("section7Title")}</h2>
              <p className="mt-2">{t("section7Body")}</p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">{t("section8Title")}</h2>
              <p className="mt-2">{t("section8Body")}</p>
            </section>
          </CardContent>
        </Card>
      </article>
    </PublicLegalShell>
  );
}
