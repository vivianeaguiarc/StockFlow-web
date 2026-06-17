import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import { serializeStockMovementFilters } from "@/features/inventory/types/stock-movement-filters";

export const stockMovementKeys = {
  all: ["stock-movements"] as const,
  list: (filters: StockMovementFilters, locale: string, tenantId?: string | null) =>
    [
      ...stockMovementKeys.all,
      serializeStockMovementFilters(filters),
      locale,
      tenantId ?? "default",
    ] as const,
};
