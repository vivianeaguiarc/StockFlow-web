"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useDashboardMetrics() {
  const locale = useLocale();
  const { dashboard } = useRepositories();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<DashboardResponse, NormalizedApiError>({
    queryKey: dashboardKeys.metrics(locale, activeTenantId),
    enabled: isReady,
    queryFn: () => dashboard.getMetrics(),
    staleTime: 60_000,
  });

  return withTenantReadiness(query, isReady);
}
