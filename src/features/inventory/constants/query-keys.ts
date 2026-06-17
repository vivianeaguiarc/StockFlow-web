import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import { serializeStockMovementFilters } from "@/features/inventory/types/stock-movement-filters";

export const stockMovementKeys = {
  all: ["stock-movements"] as const,
  list: (filters: StockMovementFilters, locale: string) =>
    [...stockMovementKeys.all, serializeStockMovementFilters(filters), locale] as const,
};
