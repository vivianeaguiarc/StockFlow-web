"use client";

import { useLocale } from "next-intl";
import { type PropsWithChildren, useMemo } from "react";

import { createDemoRepositories } from "@/demo/demo-repositories";
import { createDemoStore } from "@/demo/demo-store";
import { useTenant } from "@/features/tenant/hooks/use-tenant";
import { useAuth } from "@/providers/auth-provider";
import { apiRepositories, DataRepositoriesContext } from "@/services/repositories";

/**
 * Único ponto que decide de onde vêm os dados: API real ou modo demo. Os
 * hooks de query e mutation só chamam `useRepositories()`.
 *
 * O armazenamento do demo nasce quando a sessão demo começa e é descartado no
 * logout, junto com o cache do React Query. Ele não é recriado ao trocar de
 * idioma ou de empresa: as alterações continuam valendo.
 */
export function DataRepositoriesProvider({ children }: PropsWithChildren) {
  const { isDemoMode } = useAuth();
  const locale = useLocale();
  const { activeTenantId } = useTenant();

  const demoStore = useMemo(() => (isDemoMode ? createDemoStore() : null), [isDemoMode]);

  const repositories = useMemo(
    () =>
      demoStore
        ? createDemoRepositories({ store: demoStore, locale, tenantId: activeTenantId })
        : apiRepositories,
    [demoStore, locale, activeTenantId],
  );

  return (
    <DataRepositoriesContext.Provider value={repositories}>
      {children}
    </DataRepositoriesContext.Provider>
  );
}
