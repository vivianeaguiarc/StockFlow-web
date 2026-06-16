import { categoryService } from "@/features/categories/services/category-service";
import {
  DASHBOARD_API_PATH,
  DASHBOARD_PRODUCT_FETCH_LIMIT,
  DASHBOARD_RECENT_MOVEMENTS_LIMIT,
} from "@/features/dashboard/constants/dashboard";
import type { DashboardMetrics, DashboardResponse } from "@/features/dashboard/types/dashboard";
import {
  buildStockAlerts,
  calculateEstimatedStockValue,
  mapMovementsToRecentActivities,
} from "@/features/dashboard/utils/dashboard-mappers";
import { stockMovementService } from "@/features/inventory/services/stock-movement-service";
import { productService } from "@/features/products/services/product-service";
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

  if (Array.isArray(stockAlertsRaw) && Array.isArray(recentActivitiesRaw)) {
    return {
      metrics,
      stockAlerts: stockAlertsRaw as DashboardResponse["stockAlerts"],
      recentActivities: recentActivitiesRaw as DashboardResponse["recentActivities"],
    };
  }

  return {
    metrics,
    stockAlerts: [],
    recentActivities: [],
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

/**
 * Agrega métricas a partir dos endpoints existentes de produtos, categorias e movimentações.
 *
 * Migração futura: substituir por `GET /dashboard` no backend para evitar múltiplas
 * requisições, reduzir payload e centralizar regras de negócio (contagens, alertas, valor).
 */
async function aggregateMetricsFromDomainEndpoints(): Promise<DashboardResponse> {
  const [productsResponse, categoriesResponse, movementsResponse] = await Promise.all([
    productService.findAll({ page: 1, limit: DASHBOARD_PRODUCT_FETCH_LIMIT }),
    categoryService.findAll({ page: 1, limit: 1 }),
    stockMovementService.findAll({ page: 1, limit: DASHBOARD_RECENT_MOVEMENTS_LIMIT }),
  ]);

  const products = productsResponse.data;
  const stockAlerts = buildStockAlerts(products);
  const criticalAlertsCount = stockAlerts.filter((alert) => alert.severity === "critical").length;

  const metrics: DashboardMetrics = {
    totalProducts: productsResponse.total ?? products.length,
    lowStockProducts: stockAlerts.length,
    criticalAlertsCount,
    totalCategories: categoriesResponse.total ?? categoriesResponse.data.length,
    recentMovementsCount: movementsResponse.total ?? movementsResponse.data.length,
    estimatedStockValue: calculateEstimatedStockValue(products),
  };

  return {
    metrics,
    stockAlerts,
    recentActivities: mapMovementsToRecentActivities(movementsResponse.data),
  };
}

export const dashboardService = {
  async getMetrics(): Promise<DashboardResponse> {
    const dedicatedEndpoint = await tryFetchDedicatedDashboard();

    if (dedicatedEndpoint) {
      return dedicatedEndpoint;
    }

    return aggregateMetricsFromDomainEndpoints();
  },
};
