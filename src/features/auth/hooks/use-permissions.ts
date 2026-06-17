"use client";

import { useTranslations } from "next-intl";
import { useCallback, useMemo } from "react";

import type { Permission } from "@/features/auth/constants/permissions";
import { useSession } from "@/features/auth/hooks/use-session";
import { type AppRole, normalizeRole } from "@/features/auth/types/roles";
import {
  getPermissionsForRole,
  hasAllPermissions as checkAllPermissions,
  hasAnyPermission as checkAnyPermission,
  hasPermission as checkPermission,
} from "@/features/auth/utils/has-permission";
import { useDemoRole } from "@/providers/demo-role-provider";

export function usePermissions() {
  const tRoles = useTranslations("roles");
  const { user, isDemoMode, isLoading } = useSession();
  const { demoRole } = useDemoRole();

  const role = useMemo<AppRole | null>(() => {
    if (isDemoMode && demoRole) return demoRole;
    return normalizeRole(user?.role);
  }, [demoRole, isDemoMode, user?.role]);

  const permissions = useMemo(() => (role ? getPermissionsForRole(role) : []), [role]);

  const roleLabel = role ? tRoles(role) : (user?.role ?? null);

  const hasPermission = useCallback(
    (permission: Permission) => checkPermission(role, permission),
    [role],
  );

  const hasAnyPermission = useCallback(
    (required: Permission[]) => checkAnyPermission(role, required),
    [role],
  );

  const hasAllPermissions = useCallback(
    (required: Permission[]) => checkAllPermissions(role, required),
    [role],
  );

  return {
    role,
    roleLabel,
    permissions,
    isLoading,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
}
