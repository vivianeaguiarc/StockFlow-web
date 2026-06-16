export type MetricTrend = "positive" | "negative" | "warning" | "neutral";

export type MetricFormat = "number" | "currency";

/** Métricas agregadas retornadas pelo service de dashboard. */
export type DashboardMetrics = {
  totalProducts: number;
  lowStockProducts: number;
  criticalAlertsCount: number;
  totalCategories: number;
  recentMovementsCount: number;
  estimatedStockValue?: number;
};

export type StockAlertSeverity = "critical" | "warning";

export type StockAlert = {
  id: string;
  productName: string;
  sku: string;
  currentStock: number;
  minimumStock: number;
  severity: StockAlertSeverity;
};

export type ActivityType = "inbound" | "outbound" | "adjustment";

export type RecentActivity = {
  id: string;
  type: ActivityType;
  description: string;
  quantity: number;
  occurredAt: string;
};

/** Resposta consolidada do dashboard (API dedicada ou agregação temporária). */
export type DashboardResponse = {
  metrics: DashboardMetrics;
  stockAlerts: StockAlert[];
  recentActivities: RecentActivity[];
  charts: DashboardChartsData;
};

export type CategoryStockChartPoint = {
  category: string;
  productCount: number;
  totalQuantity: number;
};

export type MovementFlowChartPoint = {
  type: "ENTRY" | "EXIT" | "ADJUSTMENT";
  label: string;
  totalQuantity: number;
  movementCount: number;
};

export type LowStockChartPoint = {
  id: string;
  productName: string;
  currentStock: number;
  minimumStock: number;
  severity: StockAlertSeverity;
};

export type DashboardChartsData = {
  stockByCategory: CategoryStockChartPoint[];
  movementFlow: MovementFlowChartPoint[];
  lowStock: LowStockChartPoint[];
};

/** Representação visual de uma métrica nos cards do dashboard. */
export type DashboardMetric = {
  id: string;
  label: string;
  value: number;
  helperText?: string;
  trend?: MetricTrend;
  format?: MetricFormat;
};
