import type { ProductStatus } from "@/features/products/types/product";

export type ProductFilters = {
  page: number;
  limit: number;
  search?: string;
  status?: ProductStatus;
  categoryId?: string;
  minStock?: number;
  maxStock?: number;
};

export const DEFAULT_PRODUCT_LIMIT = 10;

export const PRODUCT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function createDefaultProductFilters(): ProductFilters {
  return {
    page: 1,
    limit: DEFAULT_PRODUCT_LIMIT,
  };
}

const VALID_STATUSES: ProductStatus[] = ["active", "inactive", "out_of_stock", "low_stock"];

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseOptionalPositiveInt(value: string | null): number | undefined {
  if (!value?.trim()) return undefined;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function parseStatus(value: string | null): ProductStatus | undefined {
  if (!value?.trim()) return undefined;

  return VALID_STATUSES.includes(value as ProductStatus) ? (value as ProductStatus) : undefined;
}

export function parseProductFiltersFromSearchParams(searchParams: URLSearchParams): ProductFilters {
  const filters: ProductFilters = {
    page: parsePositiveInt(searchParams.get("page"), 1),
    limit: parsePositiveInt(searchParams.get("limit"), DEFAULT_PRODUCT_LIMIT),
  };

  const search = searchParams.get("search")?.trim();
  if (search) filters.search = search;

  const status = parseStatus(searchParams.get("status"));
  if (status) filters.status = status;

  const categoryId = searchParams.get("categoryId")?.trim();
  if (categoryId) filters.categoryId = categoryId;

  const minStock = parseOptionalPositiveInt(searchParams.get("minStock"));
  if (minStock !== undefined) filters.minStock = minStock;

  const maxStock = parseOptionalPositiveInt(searchParams.get("maxStock"));
  if (maxStock !== undefined) filters.maxStock = maxStock;

  return filters;
}

export function productFiltersToSearchParams(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.page > 1) params.set("page", String(filters.page));
  if (filters.limit !== DEFAULT_PRODUCT_LIMIT) params.set("limit", String(filters.limit));
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.status) params.set("status", filters.status);
  if (filters.categoryId?.trim()) params.set("categoryId", filters.categoryId.trim());
  if (filters.minStock !== undefined) params.set("minStock", String(filters.minStock));
  if (filters.maxStock !== undefined) params.set("maxStock", String(filters.maxStock));

  return params;
}

export function serializeProductFilters(filters: ProductFilters): ProductFilters {
  const serialized = createDefaultProductFilters();

  serialized.page = filters.page;
  serialized.limit = filters.limit;

  if (filters.search?.trim()) serialized.search = filters.search.trim();
  if (filters.status) serialized.status = filters.status;
  if (filters.categoryId?.trim()) serialized.categoryId = filters.categoryId.trim();
  if (filters.minStock !== undefined) serialized.minStock = filters.minStock;
  if (filters.maxStock !== undefined) serialized.maxStock = filters.maxStock;

  return serialized;
}

export function hasActiveProductFilters(filters: ProductFilters): boolean {
  return Boolean(
    filters.search?.trim() ||
    filters.status ||
    filters.categoryId?.trim() ||
    filters.minStock !== undefined ||
    filters.maxStock !== undefined,
  );
}
