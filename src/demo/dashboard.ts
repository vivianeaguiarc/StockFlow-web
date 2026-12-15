import type { DemoStore } from "@/demo/demo-store";
import { buildDemoStockMovements } from "@/demo/inventory";
import { resolveDemoLocale } from "@/demo/locale";
import {
  formatDemoTemplate,
  getDemoDashboardCopy,
  getDemoDashboardMetricLabel,
  getDemoMisc,
} from "@/demo/messages";
import { buildDemoProducts } from "@/demo/products";
import { DEFAULT_DEMO_TENANT_ID } from "@/demo/tenants";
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

import { buildDemoCategories } from "./categories";

/** Métricas de showcase para recrutadores (escala ampliada) — fallback sem tenant. */
export const DEMO_DASHBOARD_METRICS = {
  totalProducts: 120,
  lowStockProducts: 8,
  criticalAlertsCount: 3,
  totalCategories: 15,
  recentMovementsCount: 30,
  estimatedStockValue: 245_000,
} as const;

function computeTenantMetrics(
  products: ReturnType<typeof buildDemoProducts>,
  categories: ReturnType<typeof buildDemoCategories>,
  movements: ReturnType<typeof buildDemoStockMovements>,
  stockAlerts: ReturnType<typeof buildStockAlerts>,
): DashboardMetrics {
  const lowStockProducts = products.filter(
    (product) => product.status === "low_stock" || product.status === "out_of_stock",
  ).length;
  const criticalAlertsCount = stockAlerts.filter((alert) => alert.severity === "critical").length;
  const estimatedStockValue = products.reduce(
    (total, product) => total + (product.price ?? 0) * product.quantity,
    0,
  );

  return {
    totalProducts: products.length,
    lowStockProducts,
    criticalAlertsCount,
    totalCategories: categories.length,
    recentMovementsCount: movements.length,
    estimatedStockValue: Math.round(estimatedStockValue),
  };
}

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
  tenantId?: string,
  store?: DemoStore,
): DashboardResponse {
  const movements = buildDemoStockMovements(locale, tenantId, store);
  const products = buildDemoProducts(locale, tenantId, store);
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
      const product = products.find((item) => item.id === alert.id);
      return product ? { ...alert, productName: product.name } : alert;
    }),
  };
}

export function getDemoDashboardMetrics(
  locale?: string,
  tenantId?: string,
  store?: DemoStore,
): DashboardResponse {
  const resolvedLocale = resolveDemoLocale(locale);
  const resolvedTenantId = tenantId ?? DEFAULT_DEMO_TENANT_ID;
  const products = buildDemoProducts(resolvedLocale, resolvedTenantId, store);
  const categories = buildDemoCategories(resolvedLocale, resolvedTenantId, store);
  const movements = buildDemoStockMovements(resolvedLocale, resolvedTenantId, store);
  const stockAlerts = buildStockAlerts(products).slice(0, 8);
  const recentMovements = movements.slice(0, 8);

  const metrics = computeTenantMetrics(products, categories, movements, stockAlerts);

  const base: DashboardResponse = {
    metrics,
    stockAlerts,
    recentActivities: mapMovementsToRecentActivities(recentMovements),
    charts: buildDashboardChartData(products, movements, stockAlerts),
    executive: buildExecutiveDashboardData(products, movements),
  };

  return localizeRecentActivities(base, resolvedLocale, resolvedTenantId, store);
}
