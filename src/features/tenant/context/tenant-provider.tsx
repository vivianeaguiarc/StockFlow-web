"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { getDemoTenantMemberships } from "@/demo/tenants";
import { auditKeys } from "@/features/audit/constants/query-keys";
import { useSession } from "@/features/auth/hooks/use-session";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import { dispatchNotificationsChange } from "@/features/notifications/services/notifications-storage";
import { productKeys } from "@/features/products/constants/query-keys";
import { fetchTenantMemberships } from "@/features/tenant/services/tenant-service";
import { getActiveTenantId, setActiveTenantId } from "@/features/tenant/services/tenant-storage";
import type { Tenant, TenantMembership } from "@/features/tenant/types/tenant";

export const tenantKeys = {
  all: ["tenant"] as const,
  memberships: () => [...tenantKeys.all, "memberships"] as const,
};

export type TenantContextValue = {
  memberships: TenantMembership[];
  activeTenant: Tenant | null;
  activeTenantId: string | null;
  isLoading: boolean;
  isReady: boolean;
  setActiveTenant: (tenantId: string) => void;
};

const TenantContext = createContext<TenantContextValue | null>(null);

function resolveActiveTenantId(
  memberships: TenantMembership[],
  preferredTenantId: string | null,
): string | null {
  if (memberships.length === 0) return null;

  const candidates = [preferredTenantId, getActiveTenantId()].filter(Boolean) as string[];

  for (const candidate of candidates) {
    if (memberships.some((item) => item.tenant.id === candidate)) {
      return candidate;
    }
  }

  return memberships[0]?.tenant.id ?? null;
}

export function TenantProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  const { isAuthenticated, isLoading: isSessionLoading, isDemoMode } = useSession();
  const [preferredTenantId, setPreferredTenantId] = useState<string | null>(null);

  const demoMemberships = useMemo(() => getDemoTenantMemberships(), []);

  const { data: apiMemberships = [], isLoading: isApiLoading } = useQuery({
    queryKey: tenantKeys.memberships(),
    queryFn: fetchTenantMemberships,
    enabled: isAuthenticated && !isDemoMode,
    staleTime: 5 * 60_000,
  });

  const memberships = isDemoMode ? demoMemberships : apiMemberships;

  const activeTenantId = useMemo(() => {
    if (!isAuthenticated) return null;
    return resolveActiveTenantId(memberships, preferredTenantId);
  }, [isAuthenticated, memberships, preferredTenantId]);

  useEffect(() => {
    if (!activeTenantId) return;
    setActiveTenantId(activeTenantId);
  }, [activeTenantId]);

  const setActiveTenant = useCallback(
    (tenantId: string) => {
      if (!memberships.some((item) => item.tenant.id === tenantId)) return;

      setPreferredTenantId(tenantId);
      setActiveTenantId(tenantId);
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: stockMovementKeys.all });
      void queryClient.invalidateQueries({ queryKey: auditKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      dispatchNotificationsChange();
    },
    [memberships, queryClient],
  );

  const activeTenant = useMemo(() => {
    if (!activeTenantId) return null;
    return memberships.find((item) => item.tenant.id === activeTenantId)?.tenant ?? null;
  }, [activeTenantId, memberships]);

  const isReady =
    !isSessionLoading &&
    (!isAuthenticated || isDemoMode || !isApiLoading || memberships.length > 0);

  const value = useMemo<TenantContextValue>(
    () => ({
      memberships,
      activeTenant,
      activeTenantId,
      isLoading: isSessionLoading || (isAuthenticated && !isDemoMode && isApiLoading),
      isReady,
      setActiveTenant,
    }),
    [
      activeTenant,
      activeTenantId,
      isApiLoading,
      isAuthenticated,
      isDemoMode,
      isReady,
      isSessionLoading,
      memberships,
      setActiveTenant,
    ],
  );

  return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>;
}

export function useTenantContext() {
  const ctx = useContext(TenantContext);

  if (!ctx) {
    throw new Error("useTenant deve ser usado dentro de TenantProvider.");
  }

  return ctx;
}
