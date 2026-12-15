import { z } from "zod";

import { API_PATHS } from "@/constants/api-paths";
import { categoryService } from "@/features/categories/services/category-service";
import {
  DASHBOARD_CATALOG_MAX_PAGES,
  DASHBOARD_CATALOG_PAGE_SIZE,
  DASHBOARD_CHART_MOVEMENTS_LIMIT,
  DASHBOARD_RECENT_MOVEMENTS_LIMIT,
} from "@/features/dashboard/constants/dashboard";
import type {
  DashboardMetrics,
  DashboardResponse,
  StockAlert,
} from "@/features/dashboard/types/dashboard";
import { buildDashboardChartData } from "@/features/dashboard/utils/dashboard-chart-mappers";
import {
  calculateEstimatedStockValue,
  getStockAlertSeverityFor,
  mapMovementsToRecentActivities,
  sortStockAlerts,
} from "@/features/dashboard/utils/dashboard-mappers";
import { buildExecutiveDashboardData } from "@/features/dashboard/utils/executive-dashboard-mappers";
import { stockMovementService } from "@/features/inventory/services/stock-movement-service";
import { productService } from "@/features/products/services/product-service";
import type { Product } from "@/features/products/types/product";
import { withCategoryNames } from "@/features/products/utils/product-list";
import { apiClient } from "@/services/api";
import type { components } from "@/types/api/stockflow-api";

type ApiLowStockProduct = components["schemas"]["DashboardLowStockProduct"];

/**
 * `GET /v1/dashboard/low-stock-products` (ADMIN, MANAGER e USER): todos os
 * produtos com `quantity <= minimumStock`, sem paginação, calculados no banco.
 * O contrato marca os campos como opcionais; exigimos os que a tela usa e
 * falhamos de forma explícita se faltarem.
 */
const apiLowStockProductSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  sku: z.string().optional(),
  quantity: z.number().int(),
  minimumStock: z.number().int(),
  category: z.object({ id: z.string().optional(), name: z.string().optional() }).nullish(),
  supplier: z.object({ id: z.string().optional(), name: z.string().optional() }).nullish(),
}) satisfies z.ZodType<ApiLowStockProduct>;

const lowStockEnvelopeSchema = z.object({ data: z.array(apiLowStockProductSchema) });

export function normalizeLowStockAlerts(payload: unknown): StockAlert[] {
  const result = lowStockEnvelopeSchema.safeParse(payload);

  if (!result.success) {
    throw new Error(
      `Produtos com estoque baixo fora do contrato da API: ${z.prettifyError(result.error)}`,
    );
  }

  return sortStockAlerts(
    result.data.data.map((product) => ({
      id: product.id,
      productName: product.name,
      sku: product.sku ?? "",
      currentStock: product.quantity,
      minimumStock: product.minimumStock,
      severity: getStockAlertSeverityFor(product.quantity, product.minimumStock),
    })),
  );
}

async function fetchLowStockAlerts(): Promise<StockAlert[]> {
  const { data } = await apiClient.get(API_PATHS.dashboard.lowStockProducts);
  return normalizeLowStockAlerts(data);
}

type ProductCatalog = {
  products: Product[];
  total: number;
  /** `false` quando o catálogo passou do teto de páginas e só parte foi lida. */
  complete: boolean;
};

/**
 * Lê o catálogo em páginas do tamanho máximo aceito pela API (100), até
 * `DASHBOARD_CATALOG_MAX_PAGES`. A primeira página informa o total; as demais
 * são pedidas em paralelo.
 */
async function fetchProductCatalog(): Promise<ProductCatalog> {
  const first = await productService.findAll({ page: 1, limit: DASHBOARD_CATALOG_PAGE_SIZE });
  const total = first.total ?? first.data.length;
  const totalPages = Math.max(1, Math.ceil(total / DASHBOARD_CATALOG_PAGE_SIZE));
  const pagesToFetch = Math.min(totalPages, DASHBOARD_CATALOG_MAX_PAGES);

  const rest = await Promise.all(
    Array.from({ length: pagesToFetch - 1 }, (_, index) =>
      productService.findAll({ page: index + 2, limit: DASHBOARD_CATALOG_PAGE_SIZE }),
    ),
  );

  const products = [first, ...rest].flatMap((page) => page.data);

  return { products, total, complete: products.length >= total };
}

export const dashboardService = {
  async getMetrics(): Promise<DashboardResponse> {
    const [stockAlerts, catalog, categories, movements] = await Promise.all([
      fetchLowStockAlerts(),
      fetchProductCatalog(),
      categoryService.findAll({ page: 1, limit: DASHBOARD_CATALOG_PAGE_SIZE }),
      stockMovementService.findAll({ page: 1, limit: DASHBOARD_CHART_MOVEMENTS_LIMIT }),
    ]);

    const products = withCategoryNames(catalog.products, categories.data);

    const metrics: DashboardMetrics = {
      totalProducts: catalog.total,
      lowStockProducts: stockAlerts.length,
      criticalAlertsCount: stockAlerts.filter((alert) => alert.severity === "critical").length,
      totalCategories: categories.total ?? categories.data.length,
      recentMovementsCount: movements.total ?? movements.data.length,
      // Valor parcial seria um número errado com cara de certo: sem o catálogo
      // inteiro, o card de valor estimado não é exibido.
      estimatedStockValue: catalog.complete ? calculateEstimatedStockValue(products) : undefined,
    };

    return {
      metrics,
      stockAlerts,
      recentActivities: mapMovementsToRecentActivities(
        movements.data.slice(0, DASHBOARD_RECENT_MOVEMENTS_LIMIT),
      ),
      charts: buildDashboardChartData(products, movements.data, stockAlerts),
      executive: buildExecutiveDashboardData(products, movements.data),
    };
  },
};
