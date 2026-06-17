import {
  DASHBOARD_EXECUTIVE_TOP_PRODUCTS_LIMIT,
  DASHBOARD_LOW_STOCK_CHART_LIMIT,
} from "@/features/dashboard/constants/dashboard";
import type {
  ExecutiveChartsData,
  ExecutiveDashboardData,
  ExecutiveIndicatorLevel,
  ExecutiveInsight,
  ExecutiveKpi,
  InventoryValueChartPoint,
  MovementTrendChartPoint,
  RiskChartPoint,
  TopProductChartPoint,
} from "@/features/dashboard/types/dashboard";
import {
  buildStockAlerts,
  calculateEstimatedStockValue,
  getStockAlertSeverity,
  isProductLowStock,
} from "@/features/dashboard/utils/dashboard-mappers";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import type { Product } from "@/features/products/types/product";

const monthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "short", year: "2-digit" });

function getMovementPeriodKey(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Sem data";
  return monthFormatter.format(date);
}

function mapInventoryValueByCategory(products: Product[]): InventoryValueChartPoint[] {
  const grouped = new Map<string, number>();

  for (const product of products) {
    const category = product.category?.trim() || "Sem categoria";
    const unitPrice = product.price ?? 0;
    const value = unitPrice > 0 ? unitPrice * product.quantity : 0;
    grouped.set(category, (grouped.get(category) ?? 0) + value);
  }

  return Array.from(grouped.entries())
    .map(([category, value]) => ({ category, value }))
    .filter((point) => point.value > 0)
    .sort((a, b) => b.value - a.value);
}

function mapTopMovedProducts(movements: StockMovement[], limit: number): TopProductChartPoint[] {
  const grouped = new Map<string, TopProductChartPoint>();

  for (const movement of movements) {
    const key = movement.productId;
    const name = movement.productName?.trim() || "Produto";
    const current = grouped.get(key) ?? {
      productName: name,
      movementCount: 0,
      totalQuantity: 0,
    };

    grouped.set(key, {
      productName: name,
      movementCount: current.movementCount + 1,
      totalQuantity: current.totalQuantity + movement.quantity,
    });
  }

  return Array.from(grouped.values())
    .sort((a, b) => b.movementCount - a.movementCount || b.totalQuantity - a.totalQuantity)
    .slice(0, limit);
}

function mapMovementTrend(movements: StockMovement[]): MovementTrendChartPoint[] {
  const grouped = new Map<string, { entries: number; exits: number }>();

  for (const movement of movements) {
    const period = getMovementPeriodKey(movement.createdAt ?? new Date().toISOString());
    const bucket = grouped.get(period) ?? { entries: 0, exits: 0 };

    if (movement.movementType === "ENTRY") {
      bucket.entries += movement.quantity;
    } else if (movement.movementType === "EXIT") {
      bucket.exits += movement.quantity;
    }

    grouped.set(period, bucket);
  }

  return Array.from(grouped.entries())
    .map(([period, values]) => ({ period, ...values }))
    .sort((a, b) => a.period.localeCompare(b.period, "pt-BR"));
}

function mapRiskChart(products: Product[]): RiskChartPoint[] {
  return buildStockAlerts(products)
    .slice(0, DASHBOARD_LOW_STOCK_CHART_LIMIT)
    .map((alert) => ({
      id: alert.id,
      productName: alert.productName,
      currentStock: alert.currentStock,
      minimumStock: alert.minimumStock,
    }));
}

function getTopCategoryByMovements(
  movements: StockMovement[],
  productById: Map<string, Product>,
): { name: string; count: number } | null {
  const counts = new Map<string, number>();

  for (const movement of movements) {
    const product = productById.get(movement.productId);
    const category = product?.category?.trim() || "Sem categoria";
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }

  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  if (!sorted.length) return null;

  return { name: sorted[0][0], count: sorted[0][1] };
}

function getTopCategoryByValue(
  points: InventoryValueChartPoint[],
): { name: string; value: number; share: number } | null {
  if (!points.length) return null;

  const total = points.reduce((sum, point) => sum + point.value, 0);
  if (total <= 0) return null;

  const top = points[0];
  return {
    name: top.category,
    value: top.value,
    share: Math.round((top.value / total) * 100),
  };
}

function buildExecutiveKpis(
  products: Product[],
  movements: StockMovement[],
  productById: Map<string, Product>,
): ExecutiveKpi[] {
  const stockAlerts = buildStockAlerts(products);
  const criticalCount = stockAlerts.filter((alert) => alert.severity === "critical").length;
  const totalStockValue = calculateEstimatedStockValue(products) ?? 0;
  const topCategory = getTopCategoryByMovements(movements, productById);
  const topProduct = mapTopMovedProducts(movements, 1)[0];

  const entryQty = movements
    .filter((m) => m.movementType === "ENTRY")
    .reduce((sum, m) => sum + m.quantity, 0);
  const exitQty = movements
    .filter((m) => m.movementType === "EXIT")
    .reduce((sum, m) => sum + m.quantity, 0);

  const totalUnits = products.reduce((sum, p) => sum + p.quantity, 0);
  const movementRate = totalUnits > 0 ? ((entryQty + exitQty) / totalUnits) * 100 : 0;

  const riskLevel: ExecutiveIndicatorLevel =
    criticalCount > 0 ? "critical" : stockAlerts.length > 0 ? "attention" : "positive";

  return [
    {
      id: "total-stock-value",
      label: "Valor total do estoque",
      value: totalStockValue,
      format: "currency",
      level: totalStockValue > 0 ? "positive" : "attention",
      helperText: "Soma de preço × quantidade",
    },
    {
      id: "products-at-risk",
      label: "Produtos em risco",
      value: stockAlerts.length,
      level: riskLevel,
      helperText:
        criticalCount > 0 ? `${criticalCount} em nível crítico` : "Abaixo do estoque mínimo",
    },
    {
      id: "top-category",
      label: "Categoria mais movimentada",
      value: topCategory?.count ?? 0,
      level: topCategory ? "positive" : "attention",
      helperText: topCategory?.name ?? "Sem movimentações no período",
    },
    {
      id: "top-product",
      label: "Produto mais movimentado",
      value: topProduct?.movementCount ?? 0,
      level: topProduct ? "positive" : "attention",
      helperText: topProduct?.productName ?? "Sem movimentações no período",
    },
    {
      id: "total-entries",
      label: "Total de entradas",
      value: entryQty,
      level: entryQty > 0 ? "positive" : "attention",
      helperText: "Unidades recebidas",
    },
    {
      id: "total-exits",
      label: "Total de saídas",
      value: exitQty,
      level: exitQty > 0 ? "attention" : "positive",
      helperText: "Unidades expedidas",
    },
    {
      id: "movement-rate",
      label: "Taxa de movimentação",
      value: Math.round(movementRate * 10) / 10,
      format: "percent",
      level: movementRate >= 15 ? "positive" : movementRate >= 5 ? "attention" : "critical",
      helperText: "% do estoque movimentado (entradas + saídas)",
    },
  ];
}

function buildExecutiveInsights(
  products: Product[],
  movements: StockMovement[],
  charts: ExecutiveChartsData,
): ExecutiveInsight[] {
  const insights: ExecutiveInsight[] = [];
  const stockAlerts = buildStockAlerts(products);
  const criticalCount = stockAlerts.filter((a) => a.severity === "critical").length;
  const topCategoryValue = getTopCategoryByValue(charts.inventoryValue);
  const topProduct = charts.topProducts[0];

  if (topCategoryValue) {
    insights.push({
      id: "category-share",
      message: `Categoria ${topCategoryValue.name} representa ${topCategoryValue.share}% do estoque.`,
      level: "positive",
    });
  }

  if (stockAlerts.length > 0) {
    insights.push({
      id: "risk-count",
      message: `${stockAlerts.length} produto${stockAlerts.length > 1 ? "s estão" : " está"} abaixo do estoque mínimo.`,
      level: criticalCount > 0 ? "critical" : "attention",
    });
  }

  if (topProduct) {
    insights.push({
      id: "top-moved-product",
      message: `${topProduct.productName} é o item mais movimentado.`,
      level: "positive",
    });
  }

  const totalEntries = charts.movementTrend.reduce((sum, p) => sum + p.entries, 0);
  const totalExits = charts.movementTrend.reduce((sum, p) => sum + p.exits, 0);

  if (totalEntries > totalExits) {
    insights.push({
      id: "entries-trend",
      message: "Entradas superam saídas no período analisado.",
      level: "positive",
    });
  } else if (totalExits > totalEntries) {
    insights.push({
      id: "exits-trend",
      message: "Saídas superam entradas — monitore reposição de estoque.",
      level: "attention",
    });
  }

  const lowStockProducts = products.filter(isProductLowStock);
  if (lowStockProducts.some((p) => getStockAlertSeverity(p) === "critical")) {
    insights.push({
      id: "critical-stock",
      message: "Há produtos com estoque zerado ou criticamente baixo.",
      level: "critical",
    });
  }

  return insights.slice(0, 5);
}

export function buildExecutiveCharts(
  products: Product[],
  movements: StockMovement[],
): ExecutiveChartsData {
  return {
    inventoryValue: mapInventoryValueByCategory(products),
    topProducts: mapTopMovedProducts(movements, DASHBOARD_EXECUTIVE_TOP_PRODUCTS_LIMIT),
    movementTrend: mapMovementTrend(movements),
    risk: mapRiskChart(products),
  };
}

export function buildExecutiveDashboardData(
  products: Product[],
  movements: StockMovement[],
): ExecutiveDashboardData {
  const productById = new Map(products.map((product) => [product.id, product]));
  const charts = buildExecutiveCharts(products, movements);

  return {
    kpis: buildExecutiveKpis(products, movements, productById),
    insights: buildExecutiveInsights(products, movements, charts),
    charts,
  };
}

export function createEmptyExecutiveDashboard(): ExecutiveDashboardData {
  return {
    kpis: [],
    insights: [],
    charts: {
      inventoryValue: [],
      topProducts: [],
      movementTrend: [],
      risk: [],
    },
  };
}
