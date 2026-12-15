import { z } from "zod";

import { API_PATHS } from "@/constants/api-paths";
import type {
  Category,
  CategoryListResponse,
  CategoryResponse,
  CategoryStatus,
  CreateCategoryDTO,
  UpdateCategoryDTO,
} from "@/features/categories/types/category";
import { CATEGORY_SORT, type CategoryFilters } from "@/features/categories/types/category-filters";
import { apiClient, normalizePaginatedList, unwrapApiData } from "@/services/api";
import type { components, paths } from "@/types/api/stockflow-api";

type ApiCategory = components["schemas"]["Category"];
type ApiCategoryStatus = NonNullable<ApiCategory["status"]>;
type ApiCreateCategory = components["schemas"]["CreateCategoryRequest"];
type ApiUpdateCategory = components["schemas"]["UpdateCategoryRequest"];
type ApiListCategoriesQuery = NonNullable<
  paths["/api/v1/categories"]["get"]["parameters"]["query"]
>;

/**
 * Tradução entre o status da interface e o do contrato. O `Record` exige uma
 * entrada para cada valor do spec: se o backend criar um status novo, isto
 * deixa de compilar até a interface decidir como tratá-lo.
 */
const STATUS_FROM_API: Record<ApiCategoryStatus, CategoryStatus> = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

const STATUS_TO_API: Record<CategoryStatus, ApiCategoryStatus> = {
  active: "ACTIVE",
  inactive: "INACTIVE",
};

const API_STATUSES = Object.keys(STATUS_FROM_API) as [ApiCategoryStatus, ...ApiCategoryStatus[]];

/** Validação da resposta: campo fora do contrato falha de forma explícita, sem valor padrão. */
const apiCategorySchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1),
  description: z.string().nullish(),
  status: z.enum(API_STATUSES),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
}) satisfies z.ZodType<ApiCategory>;

function normalizeCategory(data: unknown): Category {
  const result = apiCategorySchema.safeParse(data);

  if (!result.success) {
    throw new Error(`Categoria fora do contrato da API: ${z.prettifyError(result.error)}`);
  }

  const category = result.data;

  return {
    id: category.id,
    name: category.name,
    description: category.description?.trim() || undefined,
    status: STATUS_FROM_API[category.status],
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  };
}

function normalizeCategoryList(data: unknown, filters?: CategoryFilters): CategoryListResponse {
  return normalizePaginatedList(data, normalizeCategory, {
    filters,
    listKeys: ["data"],
    errorLabel: "categorias",
  });
}

function normalizeCategoryResponse(data: unknown): CategoryResponse {
  return normalizeCategory(unwrapApiData(data));
}

export function buildCategoryQueryParams(filters?: CategoryFilters): ApiListCategoriesQuery {
  const params: ApiListCategoriesQuery = {
    sortBy: filters?.sortBy ?? CATEGORY_SORT.defaultSort.sortBy,
    sortOrder: filters?.sortOrder ?? CATEGORY_SORT.defaultSort.sortOrder,
  };

  if (!filters) return params;

  params.page = filters.page;
  // Categorias paginam com `pageSize` (produtos e movimentações usam `limit`).
  params.pageSize = filters.limit;

  if (filters.search?.trim()) params.search = filters.search.trim();
  if (filters.status) params.status = STATUS_TO_API[filters.status];

  return params;
}

/** A criação não aceita status no contrato: toda categoria nasce ativa. */
export function toCreateCategoryRequest(payload: CreateCategoryDTO): ApiCreateCategory {
  return {
    name: payload.name,
    ...(payload.description ? { description: payload.description } : {}),
  };
}

export function toUpdateCategoryRequest(payload: UpdateCategoryDTO): ApiUpdateCategory {
  return {
    ...(payload.name !== undefined ? { name: payload.name } : {}),
    // Texto vazio limpa a descrição; `undefined` mantém a atual.
    ...(payload.description !== undefined ? { description: payload.description } : {}),
    ...(payload.status !== undefined ? { status: STATUS_TO_API[payload.status] } : {}),
  };
}

export const categoryService = {
  async findAll(filters?: CategoryFilters): Promise<CategoryListResponse> {
    const { data } = await apiClient.get(API_PATHS.categories, {
      params: buildCategoryQueryParams(filters),
    });
    return normalizeCategoryList(data, filters);
  },

  async findById(id: string): Promise<CategoryResponse> {
    const { data } = await apiClient.get(`${API_PATHS.categories}/${id}`);
    return normalizeCategoryResponse(data);
  },

  async create(payload: CreateCategoryDTO): Promise<CategoryResponse> {
    const { data } = await apiClient.post(API_PATHS.categories, toCreateCategoryRequest(payload));
    return normalizeCategoryResponse(data);
  },

  async update(id: string, payload: UpdateCategoryDTO): Promise<CategoryResponse> {
    const { data } = await apiClient.patch(
      `${API_PATHS.categories}/${id}`,
      toUpdateCategoryRequest(payload),
    );
    return normalizeCategoryResponse(data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${API_PATHS.categories}/${id}`);
  },
};
