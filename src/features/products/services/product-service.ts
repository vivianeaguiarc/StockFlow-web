import { API_PATHS } from "@/constants/api-paths";
import type {
  CreateProductDTO,
  Product,
  ProductListResponse,
  ProductResponse,
  ProductStatus,
  UpdateProductDTO,
} from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { apiClient, normalizePaginatedList } from "@/services/api";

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

  const minQuantity = getNumericField(raw, [
    "minQuantity",
    "min_quantity",
    "minimumQuantity",
    "minimumStock",
    "minimum_stock",
  ]);
  const price = getNumericField(raw, ["price", "unitPrice", "salePrice", "unit_price"]);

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
  return normalizePaginatedList(data, normalizeProduct, {
    filters,
    listKeys: ["data", "items", "content", "products"],
    errorLabel: "produtos",
  });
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

function mapProductWritePayload<T extends CreateProductDTO | UpdateProductDTO>(payload: T) {
  const mapped: Record<string, unknown> = { ...payload };

  if (payload.quantity !== undefined) mapped.stockQuantity = payload.quantity;
  if (payload.minQuantity !== undefined) mapped.minimumStock = payload.minQuantity;
  if (payload.price !== undefined) mapped.unitPrice = payload.price;

  return mapped;
}

export const productService = {
  async findAll(filters?: ProductFilters): Promise<ProductListResponse> {
    const { data } = await apiClient.get(API_PATHS.products, {
      params: buildProductQueryParams(filters),
    });
    return normalizeProductList(data, filters);
  },

  async findById(id: string): Promise<ProductResponse> {
    const { data } = await apiClient.get(`${API_PATHS.products}/${id}`);
    return normalizeProductResponse(data);
  },

  async create(payload: CreateProductDTO): Promise<ProductResponse> {
    const { data } = await apiClient.post(API_PATHS.products, mapProductWritePayload(payload));
    return normalizeProductResponse(data);
  },

  async update(id: string, payload: UpdateProductDTO): Promise<ProductResponse> {
    const { data } = await apiClient.patch(
      `${API_PATHS.products}/${id}`,
      mapProductWritePayload(payload),
    );
    return normalizeProductResponse(data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${API_PATHS.products}/${id}`);
  },
};
