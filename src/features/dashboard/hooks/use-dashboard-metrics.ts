"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getDemoDashboardMetrics } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { dashboardService } from "@/features/dashboard/services/dashboard-service";
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useDashboardMetrics() {
  const locale = useLocale();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();

  return useQuery<DashboardResponse, NormalizedApiError>({
    queryKey: dashboardKeys.metrics(locale),
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoDashboardMetrics(locale));
      }

      return dashboardService.getMetrics();
    },
    staleTime: 60_000,
  });
}
