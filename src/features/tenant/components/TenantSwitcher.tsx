"use client";

import { useTranslations } from "next-intl";

import { useSession } from "@/features/auth/hooks/use-session";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { isDemoTenantSlug } from "@/features/tenant/utils/tenant-display";
import { cn } from "@/utils/cn";

type TenantSwitcherProps = {
  className?: string;
  compact?: boolean;
};

function resolveTenantLabel(
  slug: string,
  fallback: string,
  t: ReturnType<typeof useTranslations<"tenant">>,
): string {
  if (!isDemoTenantSlug(slug)) return fallback;
  return t(`demoCompanies.${slug}`);
}

export function TenantSwitcher({ className, compact = false }: TenantSwitcherProps) {
  const t = useTranslations("tenant");
  const { isAuthenticated } = useSession();
  const { memberships, activeTenantId, isLoading, isReady, setActiveTenant } = useTenant();

  if (!isAuthenticated || !isReady || memberships.length === 0) return null;

  return (
    <label
      className={cn(
        "flex w-full flex-col gap-1 sm:w-auto sm:flex-row sm:items-center sm:gap-2",
        className,
      )}
    >
      <span className={cn(compact ? "sr-only" : "text-xs font-medium text-muted-foreground")}>
        {t("switchCompany")}
      </span>
      <select
        className={cn(
          "h-10 w-full min-w-0 rounded-md border border-border bg-surface px-2 text-sm text-foreground sm:h-9 sm:w-auto",
          compact ? "max-w-[8.5rem] sm:max-w-[10rem]" : "sm:max-w-[11rem]",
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
