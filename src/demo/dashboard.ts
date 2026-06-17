import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import { buildDashboardChartData } from "@/features/dashboard/utils/dashboard-chart-mappers";
import {
  buildStockAlerts,
  mapMovementsToRecentActivities,
} from "@/features/dashboard/utils/dashboard-mappers";
import { buildExecutiveDashboardData } from "@/features/dashboard/utils/executive-dashboard-mappers";

import { DEMO_STOCK_MOVEMENTS } from "./inventory";
import { DEMO_PRODUCTS } from "./products";

/** Métricas de showcase para recrutadores (escala ampliada). */
export const DEMO_DASHBOARD_METRICS = {
  totalProducts: 120,
  lowStockProducts: 8,
  criticalAlertsCount: 3,
  totalCategories: 15,
  recentMovementsCount: 30,
  estimatedStockValue: 245_000,
} as const;

export function getDemoDashboardMetrics(): DashboardResponse {
  const stockAlerts = buildStockAlerts(DEMO_PRODUCTS).slice(0, 8);
  const criticalAlertsCount = stockAlerts.filter((alert) => alert.severity === "critical").length;
  const recentMovements = DEMO_STOCK_MOVEMENTS.slice(0, 8);

  return {
    metrics: {
      totalProducts: DEMO_DASHBOARD_METRICS.totalProducts,
      lowStockProducts: DEMO_DASHBOARD_METRICS.lowStockProducts,
      criticalAlertsCount: Math.max(
        criticalAlertsCount,
        DEMO_DASHBOARD_METRICS.criticalAlertsCount,
      ),
      totalCategories: DEMO_DASHBOARD_METRICS.totalCategories,
      recentMovementsCount: DEMO_DASHBOARD_METRICS.recentMovementsCount,
      estimatedStockValue: DEMO_DASHBOARD_METRICS.estimatedStockValue,
    },
    stockAlerts,
    recentActivities: mapMovementsToRecentActivities(recentMovements),
    charts: buildDashboardChartData(DEMO_PRODUCTS, DEMO_STOCK_MOVEMENTS, stockAlerts),
    executive: buildExecutiveDashboardData(DEMO_PRODUCTS, DEMO_STOCK_MOVEMENTS),
  };
}
