"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getDemoDashboardMetrics } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { dashboardService } from "@/features/dashboard/services/dashboard-service";
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useDashboardMetrics() {
  const locale = useLocale();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();
  const { activeTenantId } = useTenant();

  return useQuery<DashboardResponse, NormalizedApiError>({
    queryKey: dashboardKeys.metrics(locale, activeTenantId),
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoDashboardMetrics(locale, activeTenantId ?? undefined));
      }

      return dashboardService.getMetrics();
    },
    staleTime: 60_000,
  });
}
