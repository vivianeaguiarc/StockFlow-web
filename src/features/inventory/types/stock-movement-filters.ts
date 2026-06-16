import type { StockMovementType } from "@/features/inventory/types/stock-movement";

export type StockMovementFilters = {
  page: number;
  limit: number;
  search?: string;
  movementType?: StockMovementType;
  productId?: string;
};

export const DEFAULT_STOCK_MOVEMENT_LIMIT = 10;

export const STOCK_MOVEMENT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function createDefaultStockMovementFilters(): StockMovementFilters {
  return {
    page: 1,
    limit: DEFAULT_STOCK_MOVEMENT_LIMIT,
  };
}

const VALID_TYPES: StockMovementType[] = ["ENTRY", "EXIT", "ADJUSTMENT"];

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseMovementType(value: string | null): StockMovementType | undefined {
  if (!value?.trim()) return undefined;

  const normalized = value.toUpperCase();

  return VALID_TYPES.includes(normalized as StockMovementType)
    ? (normalized as StockMovementType)
    : undefined;
}

export function parseStockMovementFiltersFromSearchParams(
  searchParams: URLSearchParams,
): StockMovementFilters {
  const filters: StockMovementFilters = {
    page: parsePositiveInt(searchParams.get("page"), 1),
    limit: parsePositiveInt(searchParams.get("limit"), DEFAULT_STOCK_MOVEMENT_LIMIT),
  };

  const search = searchParams.get("search")?.trim();
  if (search) filters.search = search;

  const movementType = parseMovementType(searchParams.get("movementType"));
  if (movementType) filters.movementType = movementType;

  const productId = searchParams.get("productId")?.trim();
  if (productId) filters.productId = productId;

  return filters;
}

export function stockMovementFiltersToSearchParams(filters: StockMovementFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.page > 1) params.set("page", String(filters.page));
  if (filters.limit !== DEFAULT_STOCK_MOVEMENT_LIMIT) params.set("limit", String(filters.limit));
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.movementType) params.set("movementType", filters.movementType);
  if (filters.productId?.trim()) params.set("productId", filters.productId.trim());

  return params;
}

export function serializeStockMovementFilters(filters: StockMovementFilters): StockMovementFilters {
  const serialized = createDefaultStockMovementFilters();

  serialized.page = filters.page;
  serialized.limit = filters.limit;

  if (filters.search?.trim()) serialized.search = filters.search.trim();
  if (filters.movementType) serialized.movementType = filters.movementType;
  if (filters.productId?.trim()) serialized.productId = filters.productId.trim();

  return serialized;
}

export function hasActiveStockMovementFilters(filters: StockMovementFilters): boolean {
  return Boolean(filters.search?.trim() || filters.movementType || filters.productId?.trim());
}
