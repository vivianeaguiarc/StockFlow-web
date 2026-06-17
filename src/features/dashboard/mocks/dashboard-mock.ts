/**
 * Dados de referência para desenvolvimento local / testes visuais.
 * O dashboard em produção consome a API via `dashboardService.getMetrics()`.
 */
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import { createEmptyExecutiveDashboard } from "@/features/dashboard/utils/executive-dashboard-mappers";

export const dashboardDevMock: DashboardResponse = {
  metrics: {
    totalProducts: 128,
    lowStockProducts: 7,
    criticalAlertsCount: 3,
    totalCategories: 14,
    recentMovementsCount: 43,
    estimatedStockValue: 45890.5,
  },
  stockAlerts: [
    {
      id: "alert-1",
      productName: "Parafuso Sextavado M8",
      sku: "PRF-M8-001",
      currentStock: 4,
      minimumStock: 20,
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
  ],
  charts: {
    stockByCategory: [
      { category: "Ferragens", productCount: 42, totalQuantity: 1280 },
      { category: "Elétrica", productCount: 35, totalQuantity: 890 },
    ],
    movementFlow: [
      { type: "ENTRY", label: "Entradas", totalQuantity: 320, movementCount: 18 },
      { type: "EXIT", label: "Saídas", totalQuantity: 145, movementCount: 12 },
      { type: "ADJUSTMENT", label: "Ajustes", totalQuantity: 24, movementCount: 3 },
    ],
    lowStock: [
      {
        id: "alert-1",
        productName: "Parafuso Sextavado M8",
        currentStock: 4,
        minimumStock: 20,
        severity: "critical",
      },
    ],
  },
  executive: createEmptyExecutiveDashboard(),
};
