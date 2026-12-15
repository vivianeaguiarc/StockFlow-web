import { z } from "zod";

import { API_PATHS } from "@/constants/api-paths";
import type {
  CreateProductDTO,
  Product,
  ProductEditableStatus,
  ProductListResponse,
  ProductResponse,
  ProductStatus,
  UpdateProductDTO,
} from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";
import { apiClient, normalizePaginatedList, unwrapApiData } from "@/services/api";
import type { components, paths } from "@/types/api/stockflow-api";

type ApiProduct = components["schemas"]["Product"];
type ApiCreateProduct = components["schemas"]["CreateProductRequest"];
type ApiUpdateProduct = components["schemas"]["UpdateProductRequest"];
type ApiListProductsQuery = NonNullable<paths["/api/v1/products"]["get"]["parameters"]["query"]>;

/** Validação da resposta: campo fora do contrato falha de forma explícita, sem valor padrão. */
const apiProductSchema = z.object({
  id: z.string().min(1),
  companyId: z.string().optional(),
  categoryId: z.string().nullish(),
  supplierId: z.string().nullish(),
  name: z.string().trim().min(1),
  description: z.string().nullish(),
  sku: z.string().trim().min(1),
  barcode: z.string().nullish(),
  price: z.number().nonnegative(),
  quantity: z.number().int().nonnegative(),
  minimumStock: z.number().int().nonnegative(),
  active: z.boolean(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
}) satisfies z.ZodType<ApiProduct>;

/**
 * O backend persiste apenas `active`. "Sem estoque" e "estoque baixo" são
 * derivados com a mesma regra do filtro `lowStock` da API
 * (`quantity <= minimumStock`), para que tabela e filtro concordem.
 */
export function deriveProductStatus(product: {
  active: boolean;
  quantity: number;
  minimumStock: number;
}): ProductStatus {
  if (!product.active) return "inactive";
  if (product.quantity === 0) return "out_of_stock";
  if (product.quantity <= product.minimumStock) return "low_stock";
  return "active";
}

function normalizeProduct(data: unknown): Product {
  const result = apiProductSchema.safeParse(data);

  if (!result.success) {
    throw new Error(`Produto fora do contrato da API: ${z.prettifyError(result.error)}`);
  }

  const product = result.data;

  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    description: product.description?.trim() || undefined,
    categoryId: product.categoryId ?? undefined,
    quantity: product.quantity,
    minQuantity: product.minimumStock,
    price: product.price,
    status: deriveProductStatus(product),
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

function normalizeProductList(data: unknown, filters?: ProductFilters): ProductListResponse {
  return normalizePaginatedList(data, normalizeProduct, {
    filters,
    listKeys: ["data"],
    errorLabel: "produtos",
  });
}

function normalizeProductResponse(data: unknown): ProductResponse {
  return normalizeProduct(unwrapApiData(data));
}

export function buildProductQueryParams(filters?: ProductFilters): ApiListProductsQuery {
  if (!filters) return {};

  const params: ApiListProductsQuery = {
    page: filters.page,
    limit: filters.limit,
  };

  // A API busca por nome (parcial, sem diferenciar maiúsculas). SKU tem filtro próprio.
  if (filters.search?.trim()) params.name = filters.search.trim();
  if (filters.categoryId?.trim()) params.categoryId = filters.categoryId.trim();

  switch (filters.status) {
    case "active":
      params.active = true;
      break;
    case "inactive":
      params.active = false;
      break;
    case "low_stock":
      // Mesma regra de `deriveProductStatus`: inclui os sem estoque (0 <= mínimo).
      params.active = true;
      params.lowStock = true;
      break;
    case "out_of_stock":
    case undefined:
      // "Sem estoque" não tem filtro na API e não é oferecido na interface.
      break;
  }

  return params;
}

function toApiActive(status: ProductEditableStatus): boolean {
  return status === "active";
}

export function toCreateProductRequest(payload: CreateProductDTO): ApiCreateProduct {
  return {
    name: payload.name,
    sku: payload.sku,
    ...(payload.description ? { description: payload.description } : {}),
    categoryId: payload.categoryId,
    price: payload.price,
    quantity: payload.quantity,
    minimumStock: payload.minQuantity,
    active: toApiActive(payload.status),
  };
}

/** Sem `quantity`: o estoque só muda por movimentação (o backend responde 422). */
export function toUpdateProductRequest(payload: UpdateProductDTO): ApiUpdateProduct {
  return {
    ...(payload.name !== undefined ? { name: payload.name } : {}),
    ...(payload.sku !== undefined ? { sku: payload.sku } : {}),
    // Texto vazio limpa a descrição; `undefined` mantém a atual.
    ...(payload.description !== undefined ? { description: payload.description } : {}),
    ...(payload.categoryId !== undefined ? { categoryId: payload.categoryId } : {}),
    ...(payload.price !== undefined ? { price: payload.price } : {}),
    ...(payload.minQuantity !== undefined ? { minimumStock: payload.minQuantity } : {}),
    ...(payload.status !== undefined ? { active: toApiActive(payload.status) } : {}),
  };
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
    const { data } = await apiClient.post(API_PATHS.products, toCreateProductRequest(payload));
    return normalizeProductResponse(data);
  },

  async update(id: string, payload: UpdateProductDTO): Promise<ProductResponse> {
    const { data } = await apiClient.patch(
      `${API_PATHS.products}/${id}`,
      toUpdateProductRequest(payload),
    );
    return normalizeProductResponse(data);
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${API_PATHS.products}/${id}`);
  },
};
