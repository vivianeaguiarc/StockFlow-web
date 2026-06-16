import type {
  CreateProductDTO,
  Product,
  ProductListResponse,
  ProductResponse,
  ProductStatus,
  UpdateProductDTO,
} from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { apiClient } from "@/services/api";

const PRODUCTS_BASE_PATH = "/products";

function normalizeStatus(value: unknown): ProductStatus {
  if (typeof value !== "string") return "active";

  const normalized = value.toLowerCase().replace(/-/g, "_");

  switch (normalized) {
    case "inactive":
    case "inativo":
    case "disabled":
      return "inactive";
    case "out_of_stock":
    case "outofstock":
    case "sem_estoque":
      return "out_of_stock";
    case "low_stock":
    case "lowstock":
    case "estoque_baixo":
      return "low_stock";
    case "active":
    case "ativo":
    default:
      return "active";
  }
}

function getCategoryName(raw: Record<string, unknown>): string {
  if (typeof raw.category === "string" && raw.category.trim()) {
    return raw.category;
  }

  if (raw.category && typeof raw.category === "object") {
    const category = raw.category as { name?: unknown };
    if (typeof category.name === "string" && category.name.trim()) {
      return category.name;
    }
  }

  if (typeof raw.categoryName === "string" && raw.categoryName.trim()) {
    return raw.categoryName;
  }

  return "—";
}

function getNumericField(raw: Record<string, unknown>, keys: string[]): number {
  for (const key of keys) {
    const value = raw[key];

    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && !Number.isNaN(Number(value))) {
      return Number(value);
    }
  }

  return 0;
}

function getQuantity(raw: Record<string, unknown>): number {
  return getNumericField(raw, ["quantity", "stock", "stockQuantity", "amount"]);
}

function normalizeProduct(data: unknown): Product {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de produto inválido retornado pela API.");
  }

  const raw = data as Record<string, unknown>;

  const id = raw.id ?? raw.productId;
  const name = raw.name ?? raw.productName;
  const sku = raw.sku ?? raw.code;

  if (typeof id !== "string" && typeof id !== "number") {
    throw new Error("Produto sem identificador válido.");
  }

  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Produto sem nome válido.");
  }

  if (typeof sku !== "string" || !sku.trim()) {
    throw new Error("Produto sem SKU válido.");
  }

  const categoryId =
    typeof raw.categoryId === "string"
      ? raw.categoryId
      : raw.category && typeof raw.category === "object"
        ? ((raw.category as { id?: unknown }).id as string | undefined)
        : undefined;

  const description =
    typeof raw.description === "string" && raw.description.trim()
      ? raw.description.trim()
      : undefined;

  const minQuantity = getNumericField(raw, ["minQuantity", "min_quantity", "minimumQuantity"]);
  const price = getNumericField(raw, ["price", "unitPrice", "salePrice"]);

  return {
    id: String(id),
    name: name.trim(),
    sku: sku.trim(),
    description,
    category: getCategoryName(raw),
    quantity: getQuantity(raw),
    minQuantity,
    price,
    status: normalizeStatus(raw.status),
    categoryId,
    createdAt: typeof raw.createdAt === "string" ? raw.createdAt : undefined,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : undefined,
  };
}

function normalizeProductList(data: unknown, filters?: ProductFilters): ProductListResponse {
  if (Array.isArray(data)) {
    return {
      data: data.map(normalizeProduct),
      total: data.length,
      page: filters?.page ?? 1,
      limit: filters?.limit,
    };
  }

  if (!data || typeof data !== "object") {
    throw new Error("Formato de listagem de produtos inválido.");
  }

  const payload = data as {
    data?: unknown;
    items?: unknown;
    content?: unknown;
    products?: unknown;
    total?: unknown;
    totalElements?: unknown;
    page?: unknown;
    currentPage?: unknown;
    limit?: unknown;
    pageSize?: unknown;
    size?: unknown;
    totalPages?: unknown;
  };

  const list = payload.data ?? payload.items ?? payload.content ?? payload.products;

  if (!Array.isArray(list)) {
    throw new Error("Não foi possível obter a lista de produtos da API.");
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
    data: list.map(normalizeProduct),
    total,
    page,
    limit,
    totalPages,
  };
}

function normalizeProductResponse(data: unknown): ProductResponse {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de produto inválido retornado pela API.");
  }

  const payload = data as { data?: unknown; product?: unknown };
  const product = payload.data ?? payload.product ?? data;

  return normalizeProduct(product);
}

function buildProductQueryParams(filters?: ProductFilters): Record<string, string | number> {
  if (!filters) return {};

  const params: Record<string, string | number> = {
    page: filters.page,
    limit: filters.limit,
  };

  if (filters.search?.trim()) params.search = filters.search.trim();
  if (filters.status) params.status = filters.status;
  if (filters.categoryId?.trim()) params.categoryId = filters.categoryId.trim();
  if (filters.minStock !== undefined) params.minStock = filters.minStock;
  if (filters.maxStock !== undefined) params.maxStock = filters.maxStock;

  return params;
}

export const productService = {
  async findAll(filters?: ProductFilters): Promise<ProductListResponse> {
    const { data } = await apiClient.get(PRODUCTS_BASE_PATH, {
      params: buildProductQueryParams(filters),
    });
    return normalizeProductList(data, filters);
  },

  async findById(id: string): Promise<ProductResponse> {
    const { data } = await apiClient.get(`${PRODUCTS_BASE_PATH}/${id}`);
    return normalizeProductResponse(data);
  },

  async create(payload: CreateProductDTO): Promise<ProductResponse> {
    const { data } = await apiClient.post(PRODUCTS_BASE_PATH, payload);
    return normalizeProductResponse(data);
  },

  async update(id: string, payload: UpdateProductDTO): Promise<ProductResponse> {
    const { data } = await apiClient.put(`${PRODUCTS_BASE_PATH}/${id}`, payload);
    return normalizeProductResponse(data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${PRODUCTS_BASE_PATH}/${id}`);
  },
};
