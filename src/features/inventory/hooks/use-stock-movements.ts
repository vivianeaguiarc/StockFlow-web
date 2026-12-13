"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { getDemoStockMovements } from "@/demo";
import { shouldUseDemoData } from "@/demo/is-demo-enabled";
import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import { stockMovementService } from "@/features/inventory/services/stock-movement-service";
import type { StockMovementListResponse } from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import { useIsDemoAuthEnabled } from "@/providers/env-config-provider";
import type { NormalizedApiError } from "@/services/api";

export function useStockMovements(filters: StockMovementFilters) {
  const locale = useLocale();
  const isDemoAuthEnabled = useIsDemoAuthEnabled();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<StockMovementListResponse, NormalizedApiError>({
    queryKey: stockMovementKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => {
      if (shouldUseDemoData(isDemoAuthEnabled)) {
        return Promise.resolve(getDemoStockMovements(filters, locale, activeTenantId ?? undefined));
      }

      return stockMovementService.findAll(filters);
    },
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
