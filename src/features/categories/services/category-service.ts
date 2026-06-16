import { API_PATHS } from "@/constants/api-paths";
import type {
  Category,
  CategoryListResponse,
  CategoryResponse,
  CategoryStatus,
  CreateCategoryDTO,
  UpdateCategoryDTO,
} from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import { apiClient, normalizePaginatedList } from "@/services/api";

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
  return normalizePaginatedList(data, normalizeCategory, {
    filters,
    listKeys: ["data", "items", "content", "categories"],
    errorLabel: "categorias",
  });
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
    const { data } = await apiClient.post(API_PATHS.categories, payload);
    return normalizeCategoryResponse(data);
  },

  async update(id: string, payload: UpdateCategoryDTO): Promise<CategoryResponse> {
    const { data } = await apiClient.patch(`${API_PATHS.categories}/${id}`, payload);
    return normalizeCategoryResponse(data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${API_PATHS.categories}/${id}`);
  },
};
