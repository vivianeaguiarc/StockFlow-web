import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default async function LoginPage() {
  const t = await getTranslations("auth");

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2 text-center sm:text-left">
        <p className="text-sm font-medium text-primary">{t("secureAccess")}</p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{t("loginTitle")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("loginDescription")}</p>
      </header>

      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center gap-3 py-10">
            <Spinner size="lg" label={t("loadingForm")} />
            <p className="text-sm text-muted-foreground">{t("preparingForm")}</p>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
