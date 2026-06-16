import type { DashboardData } from "@/features/dashboard/types/dashboard";

export const dashboardMockData: DashboardData = {
  metrics: [
    {
      id: "total-products",
      label: "Total de produtos",
      value: 128,
      helperText: "+12% em relação ao mês anterior",
      trend: "positive",
    },
    {
      id: "low-stock",
      label: "Produtos com baixo estoque",
      value: 7,
      helperText: "3 em nível crítico",
      trend: "warning",
    },
    {
      id: "active-categories",
      label: "Categorias ativas",
      value: 14,
      helperText: "2 adicionadas recentemente",
      trend: "neutral",
    },
    {
      id: "recent-movements",
      label: "Movimentações recentes",
      value: 43,
      helperText: "Últimos 7 dias",
      trend: "positive",
    },
  ],
  stockAlerts: [
    {
      id: "alert-1",
      productName: "Parafuso Sextavado M8",
      sku: "PRF-M8-001",
      currentStock: 4,
      minimumStock: 20,
      severity: "critical",
    },
    {
      id: "alert-2",
      productName: "Fita isolante 19mm",
      sku: "FIT-ISO-19",
      currentStock: 12,
      minimumStock: 30,
      severity: "warning",
    },
    {
      id: "alert-3",
      productName: "Luva de proteção L",
      sku: "LUV-PROT-L",
      currentStock: 8,
      minimumStock: 25,
      severity: "warning",
    },
    {
      id: "alert-4",
      productName: "Óleo lubrificante 1L",
      sku: "OLE-LUB-1L",
      currentStock: 2,
      minimumStock: 15,
      severity: "critical",
    },
  ],
  recentActivities: [
    {
      id: "activity-1",
      type: "inbound",
      description: "Entrada de estoque — Parafuso Sextavado M8",
      quantity: 50,
      occurredAt: "2026-06-16T09:15:00.000Z",
    },
    {
      id: "activity-2",
      type: "outbound",
      description: "Saída para pedido #1042 — Fita isolante 19mm",
      quantity: 6,
      occurredAt: "2026-06-16T08:42:00.000Z",
    },
    {
      id: "activity-3",
      type: "adjustment",
      description: "Ajuste de inventário — Luva de proteção L",
      quantity: 3,
      occurredAt: "2026-06-15T17:20:00.000Z",
    },
    {
      id: "activity-4",
      type: "inbound",
      description: "Entrada de estoque — Óleo lubrificante 1L",
      quantity: 24,
      occurredAt: "2026-06-15T14:05:00.000Z",
    },
    {
      id: "activity-5",
      type: "outbound",
      description: "Saída para pedido #1038 — Parafuso Sextavado M8",
      quantity: 12,
      occurredAt: "2026-06-15T11:30:00.000Z",
    },
  ],
};

export const dashboardEmptyMockData: DashboardData = {
  metrics: [
    { id: "total-products", label: "Total de produtos", value: 0, trend: "neutral" },
    { id: "low-stock", label: "Produtos com baixo estoque", value: 0, trend: "neutral" },
    { id: "active-categories", label: "Categorias ativas", value: 0, trend: "neutral" },
    { id: "recent-movements", label: "Movimentações recentes", value: 0, trend: "neutral" },
  ],
  stockAlerts: [],
  recentActivities: [],
};

/** Cenário simulado para desenvolvimento sem API. Altere para testar outros estados. */
export type DashboardMockScenario = "success" | "empty" | "error";

export const DASHBOARD_MOCK_SCENARIO: DashboardMockScenario = "success";

export const DASHBOARD_MOCK_LOADING_MS = 700;

export const dashboardMockErrorMessage =
  "Não foi possível carregar os dados do dashboard. Tente novamente em instantes.";
