"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

import { getDemoTenantMemberships } from "@/demo/tenants";
import { auditKeys } from "@/features/audit/constants/query-keys";
import { useSession } from "@/features/auth/hooks/use-session";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import { dispatchNotificationsChange } from "@/features/notifications/services/notifications-storage";
import { productKeys } from "@/features/products/constants/query-keys";
import { setRequestTenantId } from "@/features/tenant/services/tenant-request-context";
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

  if (preferredTenantId && memberships.some((item) => item.tenant.id === preferredTenantId)) {
    return preferredTenantId;
  }

  return memberships[0]?.tenant.id ?? null;
}

export function TenantProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  const { isAuthenticated, isLoading: isSessionLoading, isDemoMode } = useSession();
  // A preferência salva é lida uma única vez, na montagem. Depois disso, o tenant
  // desta aba só muda por ação do usuário nela (setActiveTenant), nunca por
  // escrita de outra aba no localStorage.
  const [preferredTenantId, setPreferredTenantId] = useState<string | null>(() =>
    getActiveTenantId(),
  );

  // Sessão encerrada (autenticado -> não autenticado): descarta a preferência para
  // não reaproveitá-la no próximo login, possivelmente de outro usuário.
  const [wasAuthenticated, setWasAuthenticated] = useState(isAuthenticated);
  if (wasAuthenticated !== isAuthenticated) {
    setWasAuthenticated(isAuthenticated);
    if (!isAuthenticated) setPreferredTenantId(null);
  }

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

  // Fonte única do X-Tenant-Id: o tenant ativo desta renderização. Layout effects
  // rodam antes dos efeitos passivos em que o React Query dispara as buscas, então
  // as queries com a chave do novo tenant já saem com o cabeçalho correto.
  useLayoutEffect(() => {
    setRequestTenantId(activeTenantId);
    return () => setRequestTenantId(null);
  }, [activeTenantId]);

  // Persistência apenas como preferência para o próximo carregamento.
  useEffect(() => {
    if (!activeTenantId) return;
    setActiveTenantId(activeTenantId);
  }, [activeTenantId]);

  const setActiveTenant = useCallback(
    (tenantId: string) => {
      if (!memberships.some((item) => item.tenant.id === tenantId)) return;

      setPreferredTenantId(tenantId);
      setActiveTenantId(tenantId);

      // As chaves já incluem o tenant, então a troca naturalmente lê outra entrada
      // do cache. A invalidação só marca os dados como desatualizados para que o
      // novo tenant seja buscado de novo. `refetchType: "none"` evita refazer agora
      // as queries ainda montadas com a chave do tenant anterior, o que gravaria
      // dados do novo tenant na entrada do anterior.
      for (const queryKey of [
        productKeys.all,
        categoryKeys.all,
        stockMovementKeys.all,
        auditKeys.all,
        dashboardKeys.all,
      ]) {
        void queryClient.invalidateQueries({ queryKey, refetchType: "none" });
      }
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
