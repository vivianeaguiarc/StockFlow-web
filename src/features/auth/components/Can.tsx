"use client";

import type { ReactNode } from "react";

import type { Permission } from "@/features/auth/constants/permissions";
import { usePermissions } from "@/features/auth/hooks/use-permissions";

export type CanProps = {
  permission?: Permission;
  any?: Permission[];
  all?: Permission[];
  children: ReactNode;
  fallback?: ReactNode;
};

/**
 * Renderização condicional por permissão (authorization UI).
 * Ver comentário em `permissions.ts` — não substitui validação no backend.
 */
export function Can({
  permission,
  any: anyPermissions,
  all: allPermissions,
  children,
  fallback = null,
}: CanProps) {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermissions();

  let allowed = false;

  if (permission) {
    allowed = hasPermission(permission);
  } else if (anyPermissions?.length) {
    allowed = hasAnyPermission(anyPermissions);
  } else if (allPermissions?.length) {
    allowed = hasAllPermissions(allPermissions);
  }

  return allowed ? <>{children}</> : <>{fallback}</>;
}
