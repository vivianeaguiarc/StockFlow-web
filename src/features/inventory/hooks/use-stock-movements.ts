"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import { stockMovementService } from "@/features/inventory/services/stock-movement-service";
import type { StockMovementListResponse } from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import type { NormalizedApiError } from "@/services/api";

export function useStockMovements(filters: StockMovementFilters) {
  return useQuery<StockMovementListResponse, NormalizedApiError>({
    queryKey: stockMovementKeys.list(filters),
    queryFn: () => stockMovementService.findAll(filters),
    placeholderData: keepPreviousData,
  });
}
