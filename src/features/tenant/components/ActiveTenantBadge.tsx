"use client";

import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui";
import { useSession } from "@/features/auth/hooks/use-session";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { isDemoTenantSlug } from "@/features/tenant/utils/tenant-display";
import { cn } from "@/utils/cn";

export type ActiveTenantBadgeProps = {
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

export function ActiveTenantBadge({ className, compact = false }: ActiveTenantBadgeProps) {
  const t = useTranslations("tenant");
  const { isAuthenticated } = useSession();
  const { activeTenant, isReady } = useTenant();

  if (!isAuthenticated || !isReady || !activeTenant) return null;

  const displayName = resolveTenantLabel(activeTenant.slug, activeTenant.name, t);

  return (
    <Badge
      variant="outline"
      size={compact ? "sm" : "md"}
      className={cn("w-fit border-primary/25 bg-primary/5 text-primary", className)}
    >
      {compact ? displayName : `${t("activeCompany")}: ${displayName}`}
    </Badge>
  );
}
