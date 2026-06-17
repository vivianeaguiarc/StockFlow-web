"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect } from "react";

import { AuthLoadingScreen } from "@/features/auth/components/AuthLoadingScreen";
import type { Permission } from "@/features/auth/constants/permissions";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { useSession } from "@/features/auth/hooks/use-session";

export type PermissionGuardProps = {
  permission: Permission;
  children: ReactNode;
  redirectTo?: string;
};

export function PermissionGuard({
  permission,
  children,
  redirectTo = "/dashboard",
}: PermissionGuardProps) {
  const router = useRouter();
  const { isLoading: isSessionLoading } = useSession();
  const { hasPermission, isLoading: isPermissionsLoading } = usePermissions();

  const isLoading = isSessionLoading || isPermissionsLoading;
  const allowed = hasPermission(permission);

  useEffect(() => {
    if (isLoading || allowed) return;
    router.replace(redirectTo);
  }, [allowed, isLoading, permission, redirectTo, router]);

  if (isLoading) {
    return <AuthLoadingScreen label="Verificando permissões" />;
  }

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
}
