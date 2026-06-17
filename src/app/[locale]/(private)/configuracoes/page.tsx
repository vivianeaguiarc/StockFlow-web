import { getTranslations } from "next-intl/server";

import { ComingSoonPage } from "@/components/layout/ComingSoonPage";
import { InstallPrompt } from "@/components/pwa/InstallPrompt";
import { DemoProfileCard } from "@/features/settings/components/DemoProfileCard";

export default async function ConfiguracoesPage() {
  const t = await getTranslations("profile");

  return (
    <div className="flex flex-col gap-6">
      <DemoProfileCard />
      <InstallPrompt />
      <ComingSoonPage eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
    </div>
  );
}
