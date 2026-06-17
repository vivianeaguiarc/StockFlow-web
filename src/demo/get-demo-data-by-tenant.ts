import { buildDemoAuditLogs } from "@/demo/audit";
import { buildDemoCategories } from "@/demo/categories";
import { buildDemoStockMovements } from "@/demo/inventory";
import { buildDemoProducts } from "@/demo/products";
import { DEFAULT_DEMO_TENANT_ID } from "@/demo/tenants";
import type { AuditLog } from "@/features/audit/types/audit";
import type { Category } from "@/features/categories/types/category";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import { createDemoNotifications } from "@/features/notifications/demo/demo-notifications";
import type { Notification } from "@/features/notifications/types/notification";
import type { Product } from "@/features/products/types/product";
import type { AppLocale } from "@/i18n/config";

import { getDemoDashboardMetrics } from "./dashboard";

export type DemoTenantData = {
  tenantId: string;
  categories: Category[];
  products: Product[];
  movements: StockMovement[];
  auditLogs: AuditLog[];
  notifications: Notification[];
  dashboard: ReturnType<typeof getDemoDashboardMetrics>;
};

function resolveTenantId(activeTenantId: string | null | undefined): string {
  return activeTenantId ?? DEFAULT_DEMO_TENANT_ID;
}

/** Retorna fixtures demo agrupados e filtrados pela empresa ativa. */
export function getDemoDataByTenant(
  activeTenantId: string | null | undefined,
  locale: AppLocale,
): DemoTenantData {
  const tenantId = resolveTenantId(activeTenantId);

  return {
    tenantId,
    categories: buildDemoCategories(locale, tenantId),
    products: buildDemoProducts(locale, tenantId),
    movements: buildDemoStockMovements(locale, tenantId),
    auditLogs: buildDemoAuditLogs(locale, tenantId),
    notifications: createDemoNotifications(locale, tenantId),
    dashboard: getDemoDashboardMetrics(locale, tenantId),
  };
}
