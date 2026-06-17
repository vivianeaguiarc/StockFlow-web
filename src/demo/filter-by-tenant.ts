export type WithTenantId = {
  tenantId: string;
};

/**
 * Filtra coleções demo pelo tenant ativo (isolamento Multi-Tenant).
 */
export function filterByTenant<T extends WithTenantId>(
  data: readonly T[],
  activeTenantId: string | null | undefined,
): T[] {
  if (!activeTenantId) return [];
  return data.filter((item) => item.tenantId === activeTenantId);
}
