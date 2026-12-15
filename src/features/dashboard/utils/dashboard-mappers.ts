import type {
  ActivityType,
  DashboardMetric,
  DashboardMetrics,
  RecentActivity,
  StockAlert,
  StockAlertSeverity,
} from "@/features/dashboard/types/dashboard";
import type { StockMovement, StockMovementType } from "@/features/inventory/types/stock-movement";
import type { Product } from "@/features/products/types/product";

export function isProductLowStock(product: Product): boolean {
  if (product.status === "low_stock" || product.status === "out_of_stock") {
    return true;
  }

  const minimum = product.minQuantity ?? 0;

  return minimum > 0 && product.quantity <= minimum;
}

/**
 * Crítico quando o produto zerou ou está em até 25% do mínimo; aviso no resto.
 * Usada tanto pelos alertas da API (`/dashboard/low-stock-products`) quanto
 * pelos alertas do modo demo, para que as duas fontes classifiquem igual.
 */
export function getStockAlertSeverityFor(
  quantity: number,
  minimumStock: number,
): StockAlertSeverity {
  if (quantity <= 0) return "critical";
  if (minimumStock > 0 && quantity <= minimumStock * 0.25) return "critical";
  return "warning";
}

export function getStockAlertSeverity(product: Product): StockAlertSeverity {
  if (product.status === "out_of_stock") return "critical";
  return getStockAlertSeverityFor(product.quantity, product.minQuantity ?? 0);
}

const SEVERITY_ORDER: Record<StockAlertSeverity, number> = { critical: 0, warning: 1 };

/** Críticos primeiro; dentro da mesma severidade, menor estoque primeiro. */
export function sortStockAlerts(alerts: StockAlert[]): StockAlert[] {
  return [...alerts].sort(
    (a, b) =>
      SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || a.currentStock - b.currentStock,
  );
}

export function buildStockAlerts(products: Product[]): StockAlert[] {
  return sortStockAlerts(
    products.filter(isProductLowStock).map((product) => ({
      id: product.id,
      productName: product.name,
      sku: product.sku,
      currentStock: product.quantity,
      minimumStock: product.minQuantity ?? 0,
      severity: getStockAlertSeverity(product),
    })),
  );
}

export function calculateEstimatedStockValue(products: Product[]): number | undefined {
  const valuedProducts = products.filter(
    (product) => typeof product.price === "number" && product.price > 0,
  );

  if (valuedProducts.length === 0) return undefined;

  return valuedProducts.reduce(
    (total, product) => total + (product.price ?? 0) * product.quantity,
    0,
  );
}

function mapMovementTypeToActivity(type: StockMovementType): ActivityType {
  switch (type) {
    case "EXIT":
      return "outbound";
    case "ADJUSTMENT":
      return "adjustment";
    case "ENTRY":
    default:
      return "inbound";
  }
}

function buildActivityDescription(movement: StockMovement): string {
  const productName = movement.productName ?? "Produto";
  const reason = movement.reason?.trim();

  switch (movement.movementType) {
    case "ENTRY":
      return reason
        ? `Entrada de estoque — ${productName} (${reason})`
        : `Entrada de estoque — ${productName}`;
    case "EXIT":
      return reason
        ? `Saída de estoque — ${productName} (${reason})`
        : `Saída de estoque — ${productName}`;
    case "ADJUSTMENT":
      return reason
        ? `Ajuste de inventário — ${productName} (${reason})`
        : `Ajuste de inventário — ${productName}`;
    default:
      return productName;
  }
}

export function mapMovementsToRecentActivities(movements: StockMovement[]): RecentActivity[] {
  return movements.map((movement) => ({
    id: movement.id,
    type: mapMovementTypeToActivity(movement.movementType),
    description: buildActivityDescription(movement),
    quantity: movement.quantity,
    occurredAt: movement.createdAt ?? new Date().toISOString(),
  }));
}

export function buildDashboardMetricCards(metrics: DashboardMetrics): DashboardMetric[] {
  const cards: DashboardMetric[] = [
    {
      id: "total-products",
      label: "Total de produtos",
      value: metrics.totalProducts,
      trend: metrics.totalProducts > 0 ? "positive" : "neutral",
    },
    {
      id: "low-stock",
      label: "Produtos com baixo estoque",
      value: metrics.lowStockProducts,
      helperText:
        metrics.criticalAlertsCount > 0
          ? `${metrics.criticalAlertsCount} em nível crítico`
          : metrics.lowStockProducts === 0
            ? "Nenhum produto abaixo do mínimo"
            : undefined,
      trend: metrics.lowStockProducts > 0 ? "warning" : "positive",
    },
    {
      id: "total-categories",
      label: "Categorias cadastradas",
      value: metrics.totalCategories,
      trend: "neutral",
    },
    {
      id: "recent-movements",
      label: "Movimentações recentes",
      value: metrics.recentMovementsCount,
      helperText: "Total registrado no sistema",
      trend: metrics.recentMovementsCount > 0 ? "positive" : "neutral",
    },
  ];

  if (metrics.estimatedStockValue !== undefined) {
    cards.push({
      id: "estimated-stock-value",
      label: "Valor estimado em estoque",
      value: metrics.estimatedStockValue,
      format: "currency",
      helperText: "Soma de preço × quantidade (produtos com preço)",
      trend: "neutral",
    });
  }

  return cards;
}

export function isDashboardEmpty(metrics: DashboardMetrics): boolean {
  return (
    metrics.totalProducts === 0 &&
    metrics.totalCategories === 0 &&
    metrics.recentMovementsCount === 0
  );
}
