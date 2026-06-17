import { API_PATHS } from "@/constants/api-paths";
import type { TenantMembership, TenantRole } from "@/features/tenant/types/tenant";
import { TENANT_ROLES } from "@/features/tenant/types/tenant";
import { apiClient } from "@/services/api/api-client";

type ApiTenant = {
  id: string;
  name: string;
  slug?: string;
};

type ApiTenantMembership = {
  tenant?: ApiTenant;
  tenantId?: string;
  tenantName?: string;
  role?: string;
};

function isTenantRole(value: string): value is TenantRole {
  return (TENANT_ROLES as readonly string[]).includes(value);
}

function mapMembership(raw: ApiTenantMembership): TenantMembership | null {
  const tenantId = raw.tenant?.id ?? raw.tenantId;
  const tenantName = raw.tenant?.name ?? raw.tenantName;

  if (!tenantId || !tenantName) return null;

  const role = raw.role && isTenantRole(raw.role) ? raw.role : "MEMBER";
  const slug = raw.tenant?.slug ?? tenantId;

  return {
    tenant: {
      id: tenantId,
      name: tenantName,
      slug,
    },
    role,
  };
}

/**
 * Lista empresas do usuário autenticado (integração futura com backend Multi-Tenant).
 */
export async function fetchTenantMemberships(): Promise<TenantMembership[]> {
  try {
    const { data } = await apiClient.get<ApiTenantMembership[] | { data: ApiTenantMembership[] }>(
      API_PATHS.tenants.memberships,
    );

    const items = Array.isArray(data) ? data : (data?.data ?? []);

    return items
      .map((item) => mapMembership(item))
      .filter((item): item is TenantMembership => item !== null);
  } catch {
    return [];
  }
}
