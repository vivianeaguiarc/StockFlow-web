"use client";

import { useTranslations } from "next-intl";

import { useSession } from "@/features/auth/hooks/use-session";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { isDemoTenantSlug } from "@/features/tenant/utils/tenant-display";
import { cn } from "@/utils/cn";

function resolveTenantLabel(
  slug: string,
  fallback: string,
  t: ReturnType<typeof useTranslations<"tenant">>,
): string {
  if (!isDemoTenantSlug(slug)) return fallback;
  return t(`demoCompanies.${slug}`);
}

export function TenantSwitcher() {
  const t = useTranslations("tenant");
  const { isAuthenticated } = useSession();
  const { memberships, activeTenantId, isLoading, isReady, setActiveTenant } = useTenant();

  if (!isAuthenticated || !isReady || memberships.length === 0) return null;

  return (
    <label className="hidden items-center gap-2 sm:inline-flex">
      <span className="sr-only">{t("switcherAria")}</span>
      <span className="text-xs font-medium text-muted-foreground">{t("switchCompany")}</span>
      <select
        className={cn(
          "h-9 max-w-[11rem] truncate rounded-md border border-border bg-surface px-2.5 text-sm text-foreground",
          isLoading && "opacity-70",
        )}
        value={activeTenantId ?? ""}
        onChange={(event) => setActiveTenant(event.target.value)}
        aria-label={t("switcherAria")}
        disabled={isLoading || memberships.length <= 1}
      >
        {memberships.map((membership) => (
          <option key={membership.tenant.id} value={membership.tenant.id}>
            {resolveTenantLabel(membership.tenant.slug, membership.tenant.name, t)}
          </option>
        ))}
      </select>
    </label>
  );
}
