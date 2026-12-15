"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";

import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import type { StockMovementListResponse } from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { withTenantReadiness } from "@/features/tenant/utils/tenant-query";
import type { NormalizedApiError } from "@/services/api";
import { useRepositories } from "@/services/repositories";

export function useStockMovements(filters: StockMovementFilters) {
  const locale = useLocale();
  const { stockMovements } = useRepositories();
  const { activeTenantId, isReady } = useTenant();

  const query = useQuery<StockMovementListResponse, NormalizedApiError>({
    queryKey: stockMovementKeys.list(filters, locale, activeTenantId),
    enabled: isReady,
    queryFn: () => stockMovements.findAll(filters),
    placeholderData: keepPreviousData,
  });

  return withTenantReadiness(query, isReady);
}
