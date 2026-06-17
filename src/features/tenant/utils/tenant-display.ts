/** Slugs das empresas demo — chaves i18n em `tenant.demoCompanies.*`. */
export const DEMO_TENANT_SLUGS = ["stockflow", "techSolutions", "globalWarehouse"] as const;

export type DemoTenantSlug = (typeof DEMO_TENANT_SLUGS)[number];

export function isDemoTenantSlug(slug: string): slug is DemoTenantSlug {
  return (DEMO_TENANT_SLUGS as readonly string[]).includes(slug);
}
