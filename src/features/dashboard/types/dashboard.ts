export type MetricTrend = "positive" | "negative" | "warning" | "neutral";

export type DashboardMetric = {
  id: string;
  label: string;
  value: number;
  helperText?: string;
  trend?: MetricTrend;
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

export type DashboardData = {
  metrics: DashboardMetric[];
  stockAlerts: StockAlert[];
  recentActivities: RecentActivity[];
};

export type DashboardStatus = "loading" | "success" | "empty" | "error";

export type DashboardState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "success"; data: DashboardData };
