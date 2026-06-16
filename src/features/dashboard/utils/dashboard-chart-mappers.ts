import { DASHBOARD_LOW_STOCK_CHART_LIMIT } from "@/features/dashboard/constants/dashboard";
import type {
  CategoryStockChartPoint,
  DashboardChartsData,
  LowStockChartPoint,
  MovementFlowChartPoint,
  StockAlert,
} from "@/features/dashboard/types/dashboard";
import type { StockMovement, StockMovementType } from "@/features/inventory/types/stock-movement";
import type { Product } from "@/features/products/types/product";

const MOVEMENT_LABELS: Record<StockMovementType, string> = {
  ENTRY: "Entradas",
  EXIT: "Saídas",
  ADJUSTMENT: "Ajustes",
};

const EMPTY_CHARTS: DashboardChartsData = {
  stockByCategory: [],
  movementFlow: [],
  lowStock: [],
};

/**
 * Transforma dados brutos da API em séries para Recharts.
 *
 * Migração futura: substituir por `GET /dashboard/analytics` com séries
 * pré-agregadas por período, categoria e tipo de movimentação no backend.
 */
export function buildDashboardChartData(
  products: Product[],
  movements: StockMovement[],
  stockAlerts: StockAlert[],
): DashboardChartsData {
  return {
    stockByCategory: mapProductsToCategoryStock(products),
    movementFlow: mapMovementsToFlowChart(movements),
    lowStock: mapAlertsToLowStockChart(stockAlerts),
  };
}

export function createEmptyDashboardCharts(): DashboardChartsData {
  return {
    stockByCategory: [...EMPTY_CHARTS.stockByCategory],
    movementFlow: [...EMPTY_CHARTS.movementFlow],
    lowStock: [...EMPTY_CHARTS.lowStock],
  };
}

export function mapProductsToCategoryStock(products: Product[]): CategoryStockChartPoint[] {
  const grouped = new Map<string, { productCount: number; totalQuantity: number }>();

  for (const product of products) {
    const category = product.category?.trim() || "Sem categoria";
    const current = grouped.get(category) ?? { productCount: 0, totalQuantity: 0 };

    grouped.set(category, {
      productCount: current.productCount + 1,
      totalQuantity: current.totalQuantity + product.quantity,
    });
  }

  return Array.from(grouped.entries())
    .map(([category, values]) => ({
      category,
      productCount: values.productCount,
      totalQuantity: values.totalQuantity,
    }))
    .sort((a, b) => b.productCount - a.productCount);
}

export function mapMovementsToFlowChart(movements: StockMovement[]): MovementFlowChartPoint[] {
  const grouped: Record<StockMovementType, { totalQuantity: number; movementCount: number }> = {
    ENTRY: { totalQuantity: 0, movementCount: 0 },
    EXIT: { totalQuantity: 0, movementCount: 0 },
    ADJUSTMENT: { totalQuantity: 0, movementCount: 0 },
  };

  for (const movement of movements) {
    const bucket = grouped[movement.movementType];
    bucket.totalQuantity += movement.quantity;
    bucket.movementCount += 1;
  }

  return (Object.keys(grouped) as StockMovementType[]).map((type) => ({
    type,
    label: MOVEMENT_LABELS[type],
    totalQuantity: grouped[type].totalQuantity,
    movementCount: grouped[type].movementCount,
  }));
}

export function mapAlertsToLowStockChart(stockAlerts: StockAlert[]): LowStockChartPoint[] {
  return stockAlerts.slice(0, DASHBOARD_LOW_STOCK_CHART_LIMIT).map((alert) => ({
    id: alert.id,
    productName: alert.productName,
    currentStock: alert.currentStock,
    minimumStock: alert.minimumStock,
    severity: alert.severity,
  }));
}

export function hasCategoryChartData(data: CategoryStockChartPoint[]): boolean {
  return data.some((point) => point.productCount > 0);
}

export function hasMovementChartData(data: MovementFlowChartPoint[]): boolean {
  return data.some((point) => point.movementCount > 0);
}

export function hasLowStockChartData(data: LowStockChartPoint[]): boolean {
  return data.length > 0;
}
