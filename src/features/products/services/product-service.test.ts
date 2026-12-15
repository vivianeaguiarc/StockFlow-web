import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import {
  formValuesToCreatePayload,
  formValuesToUpdatePayload,
  type ProductFormValues,
} from "@/features/products/schemas/product-schema";
import {
  buildProductQueryParams,
  deriveProductStatus,
  productService,
} from "@/features/products/services/product-service";
import { apiClient } from "@/services/api/api-client";
import type { components } from "@/types/api/stockflow-api";

vi.mock("@/services/api/api-client", () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

type Schemas = components["schemas"];

const PRODUCT: Schemas["Product"] = {
  id: "prod-1",
  companyId: "company-1",
  categoryId: "cat-1",
  supplierId: null,
  name: "Notebook Pro",
  description: null,
  sku: "NB-001",
  barcode: null,
  price: 4999.9,
  quantity: 12,
  minimumStock: 5,
  active: true,
  createdAt: "2026-12-01T10:00:00.000Z",
  updatedAt: "2026-12-01T10:00:00.000Z",
};

const FORM_VALUES: ProductFormValues = {
  name: "Notebook Pro",
  sku: "NB-001",
  description: "",
  categoryId: "cat-1",
  quantity: 12,
  minQuantity: 5,
  price: 4999.9,
  status: "active",
};

function envelope<T>(data: T) {
  return { data: { success: true, message: "ok", data } };
}

describe("deriveProductStatus", () => {
  it.each([
    [{ active: false, quantity: 0, minimumStock: 5 }, "inactive"],
    [{ active: true, quantity: 0, minimumStock: 0 }, "out_of_stock"],
    [{ active: true, quantity: 5, minimumStock: 5 }, "low_stock"],
    [{ active: true, quantity: 6, minimumStock: 5 }, "active"],
  ] as const)("%o → %s", (product, expected) => {
    expect(deriveProductStatus(product)).toBe(expected);
  });
});

describe("buildProductQueryParams", () => {
  const base = { page: 1, limit: 10 };

  it("busca por nome e usa limit", () => {
    expect(buildProductQueryParams({ ...base, search: " note ", categoryId: "cat-1" })).toEqual({
      page: 1,
      limit: 10,
      name: "note",
      categoryId: "cat-1",
      sortBy: "name",
      sortOrder: "asc",
    });
  });

  it("sempre envia a ordenação: sem ela a API devolve os nomes de Z a A", () => {
    expect(buildProductQueryParams()).toEqual({ sortBy: "name", sortOrder: "asc" });
    expect(
      buildProductQueryParams({ ...base, sortBy: "quantity", sortOrder: "desc" }),
    ).toMatchObject({ sortBy: "quantity", sortOrder: "desc" });
  });

  it("traduz o status para os filtros active e lowStock da API", () => {
    expect(buildProductQueryParams({ ...base, status: "active" })).toMatchObject({ active: true });
    expect(buildProductQueryParams({ ...base, status: "inactive" })).toMatchObject({
      active: false,
    });
    expect(buildProductQueryParams({ ...base, status: "low_stock" })).toMatchObject({
      active: true,
      lowStock: true,
    });
  });

  it("não envia parâmetros que a API não conhece", () => {
    const params = buildProductQueryParams({ ...base, search: "x", status: "low_stock" });

    expect(params).not.toHaveProperty("search");
    expect(params).not.toHaveProperty("status");
  });
});

describe("productService (contrato)", () => {
  beforeEach(() => {
    vi.mocked(apiClient.get).mockReset();
    vi.mocked(apiClient.post).mockReset();
    vi.mocked(apiClient.patch).mockReset();
  });

  it("normaliza a lista paginada e deriva o status", async () => {
    const response: Schemas["PaginatedProductsResponse"] = {
      data: [
        PRODUCT,
        { ...PRODUCT, id: "prod-2", quantity: 2 },
        { ...PRODUCT, id: "prod-3", active: false },
      ],
      pagination: {
        page: 1,
        limit: 10,
        totalItems: 3,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
    vi.mocked(apiClient.get).mockResolvedValue({ data: response });

    const result = await productService.findAll({ page: 1, limit: 10 });

    expect(result.total).toBe(3);
    expect(result.data.map((product) => product.status)).toEqual([
      "active",
      "low_stock",
      "inactive",
    ]);
    expect(result.data[0]).toMatchObject({
      id: "prod-1",
      categoryId: "cat-1",
      minQuantity: 5,
      price: 4999.9,
      description: undefined,
    });
    expect(result.data[0]).not.toHaveProperty("category");
  });

  it("falha de forma explícita com produto fora do contrato", async () => {
    vi.mocked(apiClient.get).mockResolvedValue(envelope({ ...PRODUCT, active: "yes" }));

    await expect(productService.findById("prod-1")).rejects.toThrow(
      /Produto fora do contrato da API/,
    );
  });

  it("cria com os nomes de campo do contrato", async () => {
    vi.mocked(apiClient.post).mockResolvedValue(envelope(PRODUCT));

    await productService.create(formValuesToCreatePayload({ ...FORM_VALUES, status: "inactive" }));

    const expected: Schemas["CreateProductRequest"] = {
      name: "Notebook Pro",
      sku: "NB-001",
      categoryId: "cat-1",
      price: 4999.9,
      quantity: 12,
      minimumStock: 5,
      active: false,
    };
    expect(apiClient.post).toHaveBeenCalledWith(API_PATHS.products, expected);
  });

  it("edita sem enviar quantity e limpa a descrição vazia", async () => {
    vi.mocked(apiClient.patch).mockResolvedValue(envelope(PRODUCT));

    await productService.update(
      "prod-1",
      formValuesToUpdatePayload({ ...FORM_VALUES, quantity: 99 }),
    );

    const expected: Schemas["UpdateProductRequest"] = {
      name: "Notebook Pro",
      sku: "NB-001",
      description: "",
      categoryId: "cat-1",
      price: 4999.9,
      minimumStock: 5,
      active: true,
    };
    expect(apiClient.patch).toHaveBeenCalledWith(`${API_PATHS.products}/prod-1`, expected);
    expect(vi.mocked(apiClient.patch).mock.calls[0]?.[1]).not.toHaveProperty("quantity");
  });
});
