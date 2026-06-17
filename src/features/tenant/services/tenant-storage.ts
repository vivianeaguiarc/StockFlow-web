export const ACTIVE_TENANT_STORAGE_KEY = "stockflow_active_tenant_id";

export function getActiveTenantId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACTIVE_TENANT_STORAGE_KEY);
}

export function setActiveTenantId(tenantId: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACTIVE_TENANT_STORAGE_KEY, tenantId);
}

export function clearActiveTenantId(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACTIVE_TENANT_STORAGE_KEY);
}
