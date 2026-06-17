import type { TenantMembership } from "@/features/tenant/types/tenant";

export const DEMO_TENANT_IDS = {
  stockflow: "tenant-demo-stockflow",
  techSolutions: "tenant-demo-tech-solutions",
  globalWarehouse: "tenant-demo-global-warehouse",
} as const;

export const DEFAULT_DEMO_TENANT_ID = DEMO_TENANT_IDS.stockflow;

/** Empresas simuladas para modo demo — nomes exibidos via i18n (`tenant.demoCompanies.*`). */
export function getDemoTenantMemberships(): TenantMembership[] {
  return [
    {
      tenant: {
        id: DEMO_TENANT_IDS.stockflow,
        name: "StockFlow Demo",
        slug: "stockflow",
      },
      role: "OWNER",
    },
    {
      tenant: {
        id: DEMO_TENANT_IDS.techSolutions,
        name: "Tech Solutions",
        slug: "techSolutions",
      },
      role: "ADMIN",
    },
    {
      tenant: {
        id: DEMO_TENANT_IDS.globalWarehouse,
        name: "Global Warehouse",
        slug: "globalWarehouse",
      },
      role: "MEMBER",
    },
  ];
}
