import type {
  Category,
  CategoryListResponse,
  CategoryResponse,
  CategoryStatus,
  CreateCategoryDTO,
  UpdateCategoryDTO,
} from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import { apiClient } from "@/services/api";

const CATEGORIES_BASE_PATH = "/categories";

function normalizeStatus(value: unknown): CategoryStatus {
  if (typeof value !== "string") return "active";

  const normalized = value.toLowerCase();

  switch (normalized) {
    case "inactive":
    case "inativo":
    case "disabled":
      return "inactive";
    case "active":
    case "ativo":
    default:
      return "active";
  }
}

function normalizeCategory(data: unknown): Category {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de categoria inválido retornado pela API.");
  }

  const raw = data as Record<string, unknown>;

  const id = raw.id ?? raw.categoryId;
  const name = raw.name ?? raw.categoryName;

  if (typeof id !== "string" && typeof id !== "number") {
    throw new Error("Categoria sem identificador válido.");
  }

  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Categoria sem nome válido.");
  }

  const description =
    typeof raw.description === "string" && raw.description.trim()
      ? raw.description.trim()
      : undefined;

  return {
    id: String(id),
    name: name.trim(),
    description,
    status: normalizeStatus(raw.status),
    createdAt: typeof raw.createdAt === "string" ? raw.createdAt : undefined,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : undefined,
  };
}

function normalizeCategoryList(data: unknown, filters?: CategoryFilters): CategoryListResponse {
  if (Array.isArray(data)) {
    return {
      data: data.map(normalizeCategory),
      total: data.length,
      page: filters?.page ?? 1,
      limit: filters?.limit,
    };
  }

  if (!data || typeof data !== "object") {
    throw new Error("Formato de listagem de categorias inválido.");
  }

  const payload = data as {
    data?: unknown;
    items?: unknown;
    content?: unknown;
    categories?: unknown;
    total?: unknown;
    totalElements?: unknown;
    page?: unknown;
    currentPage?: unknown;
    limit?: unknown;
    pageSize?: unknown;
    size?: unknown;
    totalPages?: unknown;
  };

  const list = payload.data ?? payload.items ?? payload.content ?? payload.categories;

  if (!Array.isArray(list)) {
    throw new Error("Não foi possível obter a lista de categorias da API.");
  }

  const total =
    typeof payload.total === "number"
      ? payload.total
      : typeof payload.totalElements === "number"
        ? payload.totalElements
        : list.length;

  const page =
    typeof payload.page === "number"
      ? payload.page
      : typeof payload.currentPage === "number"
        ? payload.currentPage
        : filters?.page;

  const limit =
    typeof payload.limit === "number"
      ? payload.limit
      : typeof payload.pageSize === "number"
        ? payload.pageSize
        : typeof payload.size === "number"
          ? payload.size
          : filters?.limit;

  const totalPages =
    typeof payload.totalPages === "number"
      ? payload.totalPages
      : limit && limit > 0
        ? Math.max(1, Math.ceil(total / limit))
        : undefined;

  return {
    data: list.map(normalizeCategory),
    total,
    page,
    limit,
    totalPages,
  };
}

function normalizeCategoryResponse(data: unknown): CategoryResponse {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de categoria inválido retornado pela API.");
  }

  const payload = data as { data?: unknown; category?: unknown };
  const category = payload.data ?? payload.category ?? data;

  return normalizeCategory(category);
}

function buildCategoryQueryParams(filters?: CategoryFilters): Record<string, string | number> {
  if (!filters) return {};

  const params: Record<string, string | number> = {
    page: filters.page,
    limit: filters.limit,
  };

  if (filters.search?.trim()) params.search = filters.search.trim();
  if (filters.status) params.status = filters.status;

  return params;
}

export const categoryService = {
  async findAll(filters?: CategoryFilters): Promise<CategoryListResponse> {
    const { data } = await apiClient.get(CATEGORIES_BASE_PATH, {
      params: buildCategoryQueryParams(filters),
    });
    return normalizeCategoryList(data, filters);
  },

  async findById(id: string): Promise<CategoryResponse> {
    const { data } = await apiClient.get(`${CATEGORIES_BASE_PATH}/${id}`);
    return normalizeCategoryResponse(data);
  },

  async create(payload: CreateCategoryDTO): Promise<CategoryResponse> {
    const { data } = await apiClient.post(CATEGORIES_BASE_PATH, payload);
    return normalizeCategoryResponse(data);
  },

  async update(id: string, payload: UpdateCategoryDTO): Promise<CategoryResponse> {
    const { data } = await apiClient.put(`${CATEGORIES_BASE_PATH}/${id}`, payload);
    return normalizeCategoryResponse(data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${CATEGORIES_BASE_PATH}/${id}`);
  },
};
