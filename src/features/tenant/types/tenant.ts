export const TENANT_ROLES = ["OWNER", "ADMIN", "MEMBER", "VIEWER"] as const;

export type TenantRole = (typeof TENANT_ROLES)[number];

export type Tenant = {
  id: string;
  name: string;
  slug: string;
};

export type TenantMembership = {
  tenant: Tenant;
  role: TenantRole;
};
