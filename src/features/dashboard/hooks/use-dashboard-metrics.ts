"use client";

import { useQuery } from "@tanstack/react-query";

import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { dashboardService } from "@/features/dashboard/services/dashboard-service";
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import type { NormalizedApiError } from "@/services/api";

export function useDashboardMetrics() {
  return useQuery<DashboardResponse, NormalizedApiError>({
    queryKey: dashboardKeys.metrics(),
    queryFn: () => dashboardService.getMetrics(),
    staleTime: 60_000,
  });
}
