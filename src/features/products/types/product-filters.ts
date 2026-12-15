import type { ProductStatus } from "@/features/products/types/product";
import {
  type ListSortConfig,
  parseListSort,
  type SortOrder,
  writeListSort,
} from "@/utils/list-sort";

/** Colunas da tabela que a API ordena (`sortBy`); categoria e status ela não ordena. */
export type ProductSortField = "name" | "sku" | "quantity";

export const PRODUCT_SORT: ListSortConfig<ProductSortField> = {
  fields: ["name", "sku", "quantity"],
  // A API usa `name` + `desc` quando nada é enviado (Z→A); o padrão aqui é A→Z.
  defaultSort: { sortBy: "name", sortOrder: "asc" },
};

export type ProductFilters = {
  page: number;
  limit: number;
  search?: string;
  status?: ProductStatus;
  categoryId?: string;
  sortBy?: ProductSortField;
  sortOrder?: SortOrder;
};

export const DEFAULT_PRODUCT_LIMIT = 10;

export const PRODUCT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function createDefaultProductFilters(): ProductFilters {
  return {
    page: 1,
    limit: DEFAULT_PRODUCT_LIMIT,
  };
}

/**
 * Status filtráveis na API. "Sem estoque" não tem filtro no backend: o mais
 * próximo é `lowStock` (quantidade <= estoque mínimo), já coberto por "Estoque baixo".
 */
export const PRODUCT_FILTER_STATUSES: ProductStatus[] = ["active", "inactive", "low_stock"];

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseStatus(value: string | null): ProductStatus | undefined {
  if (!value?.trim()) return undefined;

  return PRODUCT_FILTER_STATUSES.includes(value as ProductStatus)
    ? (value as ProductStatus)
    : undefined;
}

export function parseProductFiltersFromSearchParams(searchParams: URLSearchParams): ProductFilters {
  const filters: ProductFilters = {
    page: parsePositiveInt(searchParams.get("page"), 1),
    limit: parsePositiveInt(searchParams.get("limit"), DEFAULT_PRODUCT_LIMIT),
    ...parseListSort(searchParams, PRODUCT_SORT),
  };

  const search = searchParams.get("search")?.trim();
  if (search) filters.search = search;

  const status = parseStatus(searchParams.get("status"));
  if (status) filters.status = status;

  const categoryId = searchParams.get("categoryId")?.trim();
  if (categoryId) filters.categoryId = categoryId;

  return filters;
}

export function productFiltersToSearchParams(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.page > 1) params.set("page", String(filters.page));
  if (filters.limit !== DEFAULT_PRODUCT_LIMIT) params.set("limit", String(filters.limit));
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.status) params.set("status", filters.status);
  if (filters.categoryId?.trim()) params.set("categoryId", filters.categoryId.trim());
  writeListSort(params, filters, PRODUCT_SORT);

  return params;
}

export function serializeProductFilters(filters: ProductFilters): ProductFilters {
  const serialized = createDefaultProductFilters();

  serialized.page = filters.page;
  serialized.limit = filters.limit;
  serialized.sortBy = filters.sortBy ?? PRODUCT_SORT.defaultSort.sortBy;
  serialized.sortOrder = filters.sortOrder ?? PRODUCT_SORT.defaultSort.sortOrder;

  if (filters.search?.trim()) serialized.search = filters.search.trim();
  if (filters.status) serialized.status = filters.status;
  if (filters.categoryId?.trim()) serialized.categoryId = filters.categoryId.trim();

  return serialized;
}

export function hasActiveProductFilters(filters: ProductFilters): boolean {
  return Boolean(filters.search?.trim() || filters.status || filters.categoryId?.trim());
}
