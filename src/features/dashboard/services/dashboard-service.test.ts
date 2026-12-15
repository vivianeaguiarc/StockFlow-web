import { beforeEach, describe, expect, it, vi } from "vitest";

import { API_PATHS } from "@/constants/api-paths";
import {
  dashboardService,
  normalizeLowStockAlerts,
} from "@/features/dashboard/services/dashboard-service";
import { apiClient } from "@/services/api/api-client";
import type { components } from "@/types/api/stockflow-api";

vi.mock("@/services/api/api-client", () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

type Schemas = components["schemas"];

function pagination(page: number, limit: number, totalItems: number): Schemas["PaginationMeta"] {
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

function product(index: number, overrides: Partial<Schemas["Product"]> = {}): Schemas["Product"] {
  return {
    id: `prod-${index}`,
    companyId: "company-1",
    categoryId: "cat-1",
    supplierId: null,
    name: `Produto ${index}`,
    description: null,
    sku: `SKU-${index}`,
    barcode: null,
    price: 10,
    quantity: 5,
    minimumStock: 1,
    active: true,
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-01T10:00:00.000Z",
    ...overrides,
  };
}

const CATEGORIES: Schemas["PaginatedCategoriesResponse"] = {
  data: [{ id: "cat-1", companyId: "company-1", name: "Eletrônicos", status: "ACTIVE" }],
  pagination: pagination(1, 100, 1),
};

const MOVEMENTS: Schemas["PaginatedStockMovementsResponse"] = {
  data: [
    {
      id: "mov-1",
      productId: "prod-1",
      productName: "Produto 1",
      type: "IN",
      quantity: 3,
      previousQuantity: 2,
      newQuantity: 5,
      reason: null,
      createdAt: "2026-12-10T10:00:00.000Z",
    },
  ],
  pagination: pagination(1, 100, 42),
};

const LOW_STOCK: { data: Schemas["DashboardLowStockProduct"][] } = {
  data: [
    {
      id: "prod-9",
      name: "Cabo HDMI",
      sku: "CAB-9",
      quantity: 4,
      minimumStock: 5,
      category: { id: "cat-1", name: "Eletrônicos" },
      supplier: null,
    },
    {
      id: "prod-8",
      name: "Mouse",
      sku: "MOU-8",
      quantity: 0,
      minimumStock: 3,
      category: null,
      supplier: null,
    },
  ],
};

/** Responde como a API: produtos paginados de `limit` em `limit`. */
function mockApi(catalog: Schemas["Product"][]) {
  vi.mocked(apiClient.get).mockImplementation(async (url, config) => {
    const params = (config?.params ?? {}) as { page?: number; limit?: number };

    switch (url) {
      case API_PATHS.dashboard.lowStockProducts:
        return { data: LOW_STOCK };
      case API_PATHS.categories:
        return { data: CATEGORIES };
      case API_PATHS.stockMovements:
        return { data: MOVEMENTS };
      case API_PATHS.products: {
        const page = params.page ?? 1;
        const limit = params.limit ?? 10;
        if (limit > 100) throw new Error("limit acima do máximo da API");
        const response: Schemas["PaginatedProductsResponse"] = {
          data: catalog.slice((page - 1) * limit, page * limit),
          pagination: pagination(page, limit, catalog.length),
        };
        return { data: response };
      }
      default:
        throw new Error(`Rota inesperada: ${url}`);
    }
  });
}

function productPagesRequested(): number[] {
  return vi
    .mocked(apiClient.get)
    .mock.calls.filter(([url]) => url === API_PATHS.products)
    .map(([, config]) => (config?.params as { page: number }).page);
}

describe("dashboardService.getMetrics", () => {
  beforeEach(() => {
    vi.mocked(apiClient.get).mockReset();
  });

  it("nunca pede mais de 100 itens por página (máximo aceito pela API)", async () => {
    mockApi([product(1)]);

    await dashboardService.getMetrics();

    for (const [, config] of vi.mocked(apiClient.get).mock.calls) {
      const limit = (config?.params as { limit?: number } | undefined)?.limit;
      if (limit !== undefined) expect(limit).toBeLessThanOrEqual(100);
    }
  });

  it("usa o endpoint dedicado para os alertas e os totais das listagens nas métricas", async () => {
    mockApi([product(1, { price: 2, quantity: 3 }), product(2, { price: 5, quantity: 4 })]);

    const result = await dashboardService.getMetrics();

    expect(result.stockAlerts.map((alert) => alert.id)).toEqual(["prod-8", "prod-9"]);
    expect(result.metrics).toEqual({
      totalProducts: 2,
      lowStockProducts: 2,
      criticalAlertsCount: 1,
      totalCategories: 1,
      recentMovementsCount: 42,
      estimatedStockValue: 26,
    });
    expect(result.recentActivities).toHaveLength(1);
  });

  it("lê o catálogo em várias páginas e junta o nome da categoria", async () => {
    const catalog = Array.from({ length: 250 }, (_, index) => product(index + 1));
    mockApi(catalog);

    const result = await dashboardService.getMetrics();

    expect(productPagesRequested().sort()).toEqual([1, 2, 3]);
    expect(result.metrics.totalProducts).toBe(250);
    expect(result.metrics.estimatedStockValue).toBe(250 * 10 * 5);
    expect(result.charts.stockByCategory).toEqual([
      { category: "Eletrônicos", productCount: 250, totalQuantity: 1250 },
    ]);
  });

  it("para no teto de páginas e não mostra valor estimado parcial", async () => {
    const catalog = Array.from({ length: 1050 }, (_, index) => product(index + 1));
    mockApi(catalog);

    const result = await dashboardService.getMetrics();

    expect(productPagesRequested()).toHaveLength(10);
    expect(result.metrics.totalProducts).toBe(1050);
    expect(result.metrics.estimatedStockValue).toBeUndefined();
  });

  it("propaga o erro quando um endpoint falha, em vez de mostrar zeros", async () => {
    mockApi([product(1)]);
    const error = Object.assign(new Error("Forbidden"), { response: { status: 403 } });
    vi.mocked(apiClient.get).mockRejectedValueOnce(error);

    await expect(dashboardService.getMetrics()).rejects.toThrow("Forbidden");
  });
});

describe("normalizeLowStockAlerts", () => {
  it("classifica críticos (zerado ou até 25% do mínimo) antes dos avisos", () => {
    const alerts = normalizeLowStockAlerts({
      data: [
        { id: "a", name: "A", sku: "A", quantity: 9, minimumStock: 10 },
        { id: "b", name: "B", sku: "B", quantity: 2, minimumStock: 10 },
        { id: "c", name: "C", sku: "C", quantity: 0, minimumStock: 0 },
      ],
    });

    expect(alerts.map((alert) => [alert.id, alert.severity])).toEqual([
      ["c", "critical"],
      ["b", "critical"],
      ["a", "warning"],
    ]);
  });

  it("falha de forma explícita quando a resposta sai do contrato", () => {
    expect(() => normalizeLowStockAlerts({ data: [{ id: "a", name: "A" }] })).toThrow(
      /fora do contrato/,
    );
    expect(() => normalizeLowStockAlerts([])).toThrow(/fora do contrato/);
  });
});
