import type { CategoryStatus } from "@/features/categories/types/category";
import {
  type ListSortConfig,
  parseListSort,
  type SortOrder,
  writeListSort,
} from "@/utils/list-sort";

/** Colunas que a API ordena (`sortBy`); a descrição ela não ordena. */
export type CategorySortField = "name" | "status";

export const CATEGORY_SORT: ListSortConfig<CategorySortField> = {
  fields: ["name", "status"],
  defaultSort: { sortBy: "name", sortOrder: "asc" },
};

export type CategoryFilters = {
  page: number;
  limit: number;
  search?: string;
  status?: CategoryStatus;
  sortBy?: CategorySortField;
  sortOrder?: SortOrder;
};

export const DEFAULT_CATEGORY_LIMIT = 10;

export const CATEGORY_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function createDefaultCategoryFilters(): CategoryFilters {
  return {
    page: 1,
    limit: DEFAULT_CATEGORY_LIMIT,
  };
}

const VALID_STATUSES: CategoryStatus[] = ["active", "inactive"];

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseStatus(value: string | null): CategoryStatus | undefined {
  if (!value?.trim()) return undefined;

  return VALID_STATUSES.includes(value as CategoryStatus) ? (value as CategoryStatus) : undefined;
}

export function parseCategoryFiltersFromSearchParams(
  searchParams: URLSearchParams,
): CategoryFilters {
  const filters: CategoryFilters = {
    page: parsePositiveInt(searchParams.get("page"), 1),
    limit: parsePositiveInt(searchParams.get("limit"), DEFAULT_CATEGORY_LIMIT),
    ...parseListSort(searchParams, CATEGORY_SORT),
  };

  const search = searchParams.get("search")?.trim();
  if (search) filters.search = search;

  const status = parseStatus(searchParams.get("status"));
  if (status) filters.status = status;

  return filters;
}

export function categoryFiltersToSearchParams(filters: CategoryFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.page > 1) params.set("page", String(filters.page));
  if (filters.limit !== DEFAULT_CATEGORY_LIMIT) params.set("limit", String(filters.limit));
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.status) params.set("status", filters.status);
  writeListSort(params, filters, CATEGORY_SORT);

  return params;
}

export function serializeCategoryFilters(filters: CategoryFilters): CategoryFilters {
  const serialized = createDefaultCategoryFilters();

  serialized.page = filters.page;
  serialized.limit = filters.limit;
  serialized.sortBy = filters.sortBy ?? CATEGORY_SORT.defaultSort.sortBy;
  serialized.sortOrder = filters.sortOrder ?? CATEGORY_SORT.defaultSort.sortOrder;

  if (filters.search?.trim()) serialized.search = filters.search.trim();
  if (filters.status) serialized.status = filters.status;

  return serialized;
}

export function hasActiveCategoryFilters(filters: CategoryFilters): boolean {
  return Boolean(filters.search?.trim() || filters.status);
}
