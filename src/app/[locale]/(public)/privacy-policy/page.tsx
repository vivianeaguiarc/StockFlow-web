import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PublicLegalShell } from "@/components/layout/PublicFooterLinks";
import { DataPrivacyNotice } from "@/components/privacy/DataPrivacyNotice";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal.privacy");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function PrivacyPolicyPage() {
  const t = await getTranslations("legal.privacy");

  return (
    <PublicLegalShell>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h1>
          <p className="text-sm text-muted-foreground">{t("updatedAt")}</p>
        </header>

        <DataPrivacyNotice />

        <section className="prose prose-sm max-w-none text-muted-foreground">
          <h2 className="text-lg font-semibold text-foreground">{t("section1Title")}</h2>
          <p>{t("section1Body")}</p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">{t("section2Title")}</h2>
          <p>{t("section2Intro")}</p>
          <ul className="list-disc pl-5">
            <li>{t("section2Item1")}</li>
            <li>{t("section2Item2")}</li>
            <li>{t("section2Item3")}</li>
            <li>{t("section2Item4")}</li>
          </ul>

          <h2 className="mt-6 text-lg font-semibold text-foreground">{t("section3Title")}</h2>
          <p>{t("section3Body")}</p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">{t("section4Title")}</h2>
          <p>{t("section4Body")}</p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">{t("section5Title")}</h2>
          <p>{t("section5Body")}</p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">{t("section6Title")}</h2>
          <p>{t("section6Body")}</p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">{t("section7Title")}</h2>
          <p>{t("section7Body")}</p>
        </section>
      </article>
    </PublicLegalShell>
  );
}
