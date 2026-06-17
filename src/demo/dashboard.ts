import { resolveDemoLocale } from "@/demo/locale";
import {
  formatDemoTemplate,
  getDemoDashboardCopy,
  getDemoDashboardMetricLabel,
  getDemoMisc,
} from "@/demo/messages";
import type {
  DashboardMetric,
  DashboardMetrics,
  DashboardResponse,
} from "@/features/dashboard/types/dashboard";
import { buildDashboardChartData } from "@/features/dashboard/utils/dashboard-chart-mappers";
import {
  buildDashboardMetricCards,
  buildStockAlerts,
  mapMovementsToRecentActivities,
} from "@/features/dashboard/utils/dashboard-mappers";
import { buildExecutiveDashboardData } from "@/features/dashboard/utils/executive-dashboard-mappers";
import type { AppLocale } from "@/i18n/config";

import { buildDemoStockMovements } from "./inventory";
import { buildDemoProducts } from "./products";

/** Métricas de showcase para recrutadores (escala ampliada). */
export const DEMO_DASHBOARD_METRICS = {
  totalProducts: 120,
  lowStockProducts: 8,
  criticalAlertsCount: 3,
  totalCategories: 15,
  recentMovementsCount: 30,
  estimatedStockValue: 245_000,
} as const;

export function buildDemoDashboardMetricCards(
  metrics: DashboardMetrics,
  locale: AppLocale,
): DashboardMetric[] {
  return buildDashboardMetricCards(metrics).map((metric) => {
    const label = getDemoDashboardMetricLabel(metric.id, locale) ?? metric.label;
    let helperText = metric.helperText;

    if (metric.id === "low-stock") {
      if (metrics.criticalAlertsCount > 0) {
        const template = getDemoDashboardCopy<string>("metricsHelper", "critical", locale);
        helperText = template
          ? formatDemoTemplate(template, { count: metrics.criticalAlertsCount })
          : helperText;
      } else if (metrics.lowStockProducts === 0) {
        helperText =
          getDemoDashboardCopy<string>("metricsHelper", "noLowStock", locale) ?? helperText;
      }
    }

    if (metric.id === "recent-movements") {
      helperText =
        getDemoDashboardCopy<string>("metricsHelper", "movementsTotal", locale) ?? helperText;
    }

    if (metric.id === "estimated-stock-value") {
      helperText =
        getDemoDashboardCopy<string>("metricsHelper", "stockValue", locale) ?? helperText;
    }

    return { ...metric, label, helperText };
  });
}

function localizeRecentActivities(
  response: DashboardResponse,
  locale: AppLocale,
): DashboardResponse {
  const movements = buildDemoStockMovements(locale);
  const productFallback = getDemoMisc("product", locale);

  return {
    ...response,
    recentActivities: response.recentActivities.map((activity) => {
      const movement = movements.find((item) => item.id === activity.id);
      if (!movement) return activity;

      const productName = movement.productName ?? productFallback;
      const reason = movement.reason?.trim();

      const template =
        movement.movementType === "ENTRY"
          ? reason
            ? getDemoDashboardCopy<string>("activities", "entryWithReason", locale)
            : getDemoDashboardCopy<string>("activities", "entry", locale)
          : movement.movementType === "EXIT"
            ? reason
              ? getDemoDashboardCopy<string>("activities", "exitWithReason", locale)
              : getDemoDashboardCopy<string>("activities", "exit", locale)
            : reason
              ? getDemoDashboardCopy<string>("activities", "adjustmentWithReason", locale)
              : getDemoDashboardCopy<string>("activities", "adjustment", locale);

      return {
        ...activity,
        description: template
          ? formatDemoTemplate(template, { product: productName, reason: reason ?? "" })
          : productName,
      };
    }),
    stockAlerts: response.stockAlerts.map((alert) => {
      const product = buildDemoProducts(locale).find((item) => item.id === alert.id);
      return product ? { ...alert, productName: product.name } : alert;
    }),
  };
}

export function getDemoDashboardMetrics(locale?: string): DashboardResponse {
  const resolvedLocale = resolveDemoLocale(locale);
  const products = buildDemoProducts(resolvedLocale);
  const movements = buildDemoStockMovements(resolvedLocale);
  const stockAlerts = buildStockAlerts(products).slice(0, 8);
  const criticalAlertsCount = stockAlerts.filter((alert) => alert.severity === "critical").length;
  const recentMovements = movements.slice(0, 8);

  const base: DashboardResponse = {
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
    charts: buildDashboardChartData(products, movements, stockAlerts),
    executive: buildExecutiveDashboardData(products, movements),
  };

  return localizeRecentActivities(base, resolvedLocale);
}
