import { type Permission, ROLE_PERMISSIONS } from "@/features/auth/constants/permissions";
import type { AppRole } from "@/features/auth/types/roles";

export function getPermissionsForRole(role: AppRole): readonly Permission[] {
  return ROLE_PERMISSIONS[role];
}

export function hasPermission(role: AppRole | null, permission: Permission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function hasAnyPermission(role: AppRole | null, permissions: Permission[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

export function hasAllPermissions(role: AppRole | null, permissions: Permission[]): boolean {
  return permissions.every((permission) => hasPermission(role, permission));
}
