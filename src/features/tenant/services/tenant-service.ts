import { API_PATHS } from "@/constants/api-paths";
import type { TenantMembership, TenantRole } from "@/features/tenant/types/tenant";
import { apiClient } from "@/services/api/api-client";
import { unwrapApiData } from "@/services/api/api-response";

/**
 * Papel do usuário no backend (ADMIN, MANAGER, USER) traduzido para o papel de
 * vínculo com a empresa usado na interface. Os dois conjuntos ainda divergem;
 * a unificação depende do contrato via OpenAPI (T-07).
 */
function toTenantRole(userRole?: string): TenantRole {
  return userRole === "ADMIN" ? "ADMIN" : "MEMBER";
}

/**
 * Empresa do usuário autenticado como lista de vínculos.
 *
 * O backend é de empresa única por usuário: a empresa vem do JWT e não existe
 * rota de vínculos. Por isso a lista tem sempre um item. Erros não são
 * engolidos: ficam no estado de erro da query.
 */
export async function fetchCompanyMemberships(userRole?: string): Promise<TenantMembership[]> {
  const { data } = await apiClient.get<unknown>(API_PATHS.companies.me);
  const company = unwrapApiData(data);

  if (!company || typeof company.id !== "string" || typeof company.name !== "string") {
    throw new Error("Resposta inválida de /companies/me.");
  }

  return [
    {
      tenant: { id: company.id, name: company.name, slug: company.id },
      role: toTenantRole(userRole),
    },
  ];
}
