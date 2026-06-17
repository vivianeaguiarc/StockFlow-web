import { getTranslations } from "next-intl/server";

import { ComingSoonPage } from "@/components/layout/ComingSoonPage";

export default async function RelatoriosPage() {
  const t = await getTranslations("reports");

  return (
    <ComingSoonPage eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
  );
}
