import { categoryService } from "@/features/categories/services/category-service";
import {
  DASHBOARD_API_PATH,
  DASHBOARD_CHART_MOVEMENTS_LIMIT,
  DASHBOARD_PRODUCT_FETCH_LIMIT,
  DASHBOARD_RECENT_MOVEMENTS_LIMIT,
} from "@/features/dashboard/constants/dashboard";
import type { DashboardMetrics, DashboardResponse } from "@/features/dashboard/types/dashboard";
import { buildDashboardChartData } from "@/features/dashboard/utils/dashboard-chart-mappers";
import {
  buildStockAlerts,
  calculateEstimatedStockValue,
  mapMovementsToRecentActivities,
} from "@/features/dashboard/utils/dashboard-mappers";
import {
  buildExecutiveDashboardData,
  createEmptyExecutiveDashboard,
} from "@/features/dashboard/utils/executive-dashboard-mappers";
import { stockMovementService } from "@/features/inventory/services/stock-movement-service";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import { productService } from "@/features/products/services/product-service";
import type { Product } from "@/features/products/types/product";
import { apiClient } from "@/services/api";
import { normalizeApiError } from "@/services/api";

function getNumericField(raw: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const value = raw[key];

    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && !Number.isNaN(Number(value))) {
      return Number(value);
    }
  }

  return undefined;
}

function normalizeDashboardResponse(data: unknown): DashboardResponse {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de dashboard inválido retornado pela API.");
  }

  const payload = data as Record<string, unknown>;
  const root = (payload.data ?? payload.dashboard ?? payload) as Record<string, unknown>;

  const metricsRaw = (root.metrics ?? root.summary ?? root) as Record<string, unknown>;

  const metrics: DashboardMetrics = {
    totalProducts: getNumericField(metricsRaw, ["totalProducts", "total_products"]) ?? 0,
    lowStockProducts:
      getNumericField(metricsRaw, ["lowStockProducts", "low_stock_products", "lowStock"]) ?? 0,
    criticalAlertsCount:
      getNumericField(metricsRaw, ["criticalAlertsCount", "critical_alerts_count"]) ?? 0,
    totalCategories:
      getNumericField(metricsRaw, ["totalCategories", "total_categories", "categories"]) ?? 0,
    recentMovementsCount:
      getNumericField(metricsRaw, [
        "recentMovementsCount",
        "recent_movements_count",
        "movements",
      ]) ?? 0,
    estimatedStockValue: getNumericField(metricsRaw, [
      "estimatedStockValue",
      "estimated_stock_value",
      "stockValue",
    ]),
  };

  const stockAlertsRaw = root.stockAlerts ?? root.stock_alerts ?? root.alerts;
  const recentActivitiesRaw = root.recentActivities ?? root.recent_activities ?? root.activities;

  const stockAlerts = Array.isArray(stockAlertsRaw)
    ? (stockAlertsRaw as DashboardResponse["stockAlerts"])
    : [];

  const recentActivities = Array.isArray(recentActivitiesRaw)
    ? (recentActivitiesRaw as DashboardResponse["recentActivities"])
    : [];

  return {
    metrics,
    stockAlerts,
    recentActivities,
    charts: buildDashboardChartData([], [], stockAlerts),
    executive: createEmptyExecutiveDashboard(),
  };
}

async function tryFetchDedicatedDashboard(): Promise<DashboardResponse | null> {
  try {
    const { data } = await apiClient.get(DASHBOARD_API_PATH);
    return normalizeDashboardResponse(data);
  } catch (error) {
    const normalized = normalizeApiError(error);

    if (normalized.statusCode === 404) {
      return null;
    }

    throw error;
  }
}

type DashboardDomainData = {
  products: Product[];
  productsTotal: number;
  categoriesTotal: number;
  movements: StockMovement[];
  movementsTotal: number;
};

/**
 * Busca dados de domínio usados para métricas e gráficos.
 * Agregação temporária no frontend — migrar para endpoint dedicado no backend.
 */
async function fetchDashboardDomainData(): Promise<DashboardDomainData> {
  const movementsLimit = Math.max(
    DASHBOARD_RECENT_MOVEMENTS_LIMIT,
    DASHBOARD_CHART_MOVEMENTS_LIMIT,
  );

  const [productsResponse, categoriesResponse, movementsResponse] = await Promise.all([
    productService.findAll({ page: 1, limit: DASHBOARD_PRODUCT_FETCH_LIMIT }),
    categoryService.findAll({ page: 1, limit: 1 }),
    stockMovementService.findAll({ page: 1, limit: movementsLimit }),
  ]);

  return {
    products: productsResponse.data,
    productsTotal: productsResponse.total ?? productsResponse.data.length,
    categoriesTotal: categoriesResponse.total ?? categoriesResponse.data.length,
    movements: movementsResponse.data,
    movementsTotal: movementsResponse.total ?? movementsResponse.data.length,
  };
}

function buildDashboardResponseFromDomain(domain: DashboardDomainData): DashboardResponse {
  const stockAlerts = buildStockAlerts(domain.products);
  const criticalAlertsCount = stockAlerts.filter((alert) => alert.severity === "critical").length;

  const metrics: DashboardMetrics = {
    totalProducts: domain.productsTotal,
    lowStockProducts: stockAlerts.length,
    criticalAlertsCount,
    totalCategories: domain.categoriesTotal,
    recentMovementsCount: domain.movementsTotal,
    estimatedStockValue: calculateEstimatedStockValue(domain.products),
  };

  return {
    metrics,
    stockAlerts,
    recentActivities: mapMovementsToRecentActivities(
      domain.movements.slice(0, DASHBOARD_RECENT_MOVEMENTS_LIMIT),
    ),
    charts: buildDashboardChartData(domain.products, domain.movements, stockAlerts),
    executive: buildExecutiveDashboardData(domain.products, domain.movements),
  };
}

export const dashboardService = {
  async getMetrics(): Promise<DashboardResponse> {
    let dedicated: DashboardResponse | null = null;

    try {
      dedicated = await tryFetchDedicatedDashboard();
    } catch (error) {
      const normalized = normalizeApiError(error);
      if (normalized.statusCode !== 404) {
        throw error;
      }
    }

    try {
      const domain = await fetchDashboardDomainData();
      const aggregated = buildDashboardResponseFromDomain(domain);

      if (!dedicated) {
        return aggregated;
      }

      return {
        ...dedicated,
        stockAlerts: aggregated.stockAlerts.length ? aggregated.stockAlerts : dedicated.stockAlerts,
        recentActivities: aggregated.recentActivities.length
          ? aggregated.recentActivities
          : dedicated.recentActivities,
        charts: aggregated.charts,
        executive: aggregated.executive,
      };
    } catch (error) {
      if (dedicated) {
        return dedicated;
      }

      throw error;
    }
  },
};
