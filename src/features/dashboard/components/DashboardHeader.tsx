"use client";

import { useLocale, useTranslations } from "next-intl";

import { Badge } from "@/components/ui";
import { useSession } from "@/features/auth/hooks/use-session";
import { ActiveTenantBadge } from "@/features/tenant/components/ActiveTenantBadge";
import { cn } from "@/utils/cn";

function getDisplayName(
  name: string | undefined,
  email: string | undefined,
  fallback: string,
): string {
  if (name?.trim()) return name.trim();
  if (email?.trim()) return email.split("@")[0] ?? fallback;
  return fallback;
}

export function DashboardHeader() {
  const { user } = useSession();
  const locale = useLocale();
  const t = useTranslations("dashboard");

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? t("greetingMorning") : hour < 18 ? t("greetingAfternoon") : t("greetingEvening");

  const displayName = getDisplayName(user?.name, user?.email, t("userFallback"));

  const formattedDate = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <header
      className={cn(
        "flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className="flex flex-col gap-2">
        <ActiveTenantBadge />
        <p className="text-sm font-medium text-primary">{greeting},</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {displayName}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t("description")}
        </p>
      </div>
      <Badge variant="outline" size="md" className="w-fit capitalize">
        {formattedDate}
      </Badge>
    </header>
  );
}
