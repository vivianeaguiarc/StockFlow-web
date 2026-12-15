import { z } from "zod";

import type { AuditAction, AuditEntity, AuditLog } from "@/features/audit/types/audit";
import type { components } from "@/types/api/stockflow-api";

type ApiAuditLog = components["schemas"]["AuditLog"];

/**
 * Nome da entidade gravado pelo backend para cada entidade da interface. O
 * filtro do backend compara sem diferenciar maiúsculas, mas enviamos o nome
 * exato para não depender disso.
 */
export const AUDIT_ENTITY_TO_API: Record<Exclude<AuditEntity, "OTHER">, string> = {
  PRODUCT: "Product",
  CATEGORY: "Category",
  INVENTORY_MOVEMENT: "StockMovement",
  USER: "User",
  COMPANY: "Company",
  SUPPLIER: "Supplier",
};

const ENTITY_FROM_API = new Map<string, AuditEntity>(
  Object.entries(AUDIT_ENTITY_TO_API).map(([entity, apiName]) => [
    apiName.toLowerCase(),
    entity as AuditEntity,
  ]),
);

/** O contrato define `entity` como texto livre: valor desconhecido é exibido como "Outro". */
function toAuditEntity(value: string): AuditEntity {
  return ENTITY_FROM_API.get(value.trim().toLowerCase()) ?? "OTHER";
}

const API_ACTIONS = [
  "CREATE",
  "UPDATE",
  "DELETE",
  "CREATE_USER",
  "UPDATE_USER",
  "DELETE_USER",
  "CREATE_PRODUCT",
  "UPDATE_PRODUCT",
  "DELETE_PRODUCT",
  "CREATE_STOCK_MOVEMENT",
  "CREATE_COMPANY",
  "UPDATE_COMPANY",
  "DELETE_COMPANY",
  "LOGIN",
  "LOGOUT",
  "REFRESH",
  "REFRESH_TOKEN",
  "STOCK_ENTRY",
  "STOCK_EXIT",
  "STOCK_ADJUSTMENT",
] as const satisfies readonly AuditAction[];

// Garante que a lista acima cobre todo o enum do spec (e nada além dele).
type MissingActions = Exclude<AuditAction, (typeof API_ACTIONS)[number]>;
const assertAllActions: MissingActions extends never ? true : MissingActions = true;
void assertAllActions;

const jsonObject = z.record(z.string(), z.unknown());

/**
 * Validação da resposta: campo fora do contrato falha de forma explícita.
 * `metadata`/`oldValue`/`newValue` ficam fora do `satisfies` porque o gerador
 * os tipa como `Record<string, never>`, que não representa JSON arbitrário.
 */
const apiAuditLogSchema = z.object({
  id: z.string().min(1),
  companyId: z.string().optional(),
  userId: z.string().nullish(),
  action: z.enum(API_ACTIONS),
  entity: z.string(),
  entityId: z.string().nullish(),
  metadata: jsonObject.nullish(),
  oldValue: jsonObject.nullish(),
  newValue: jsonObject.nullish(),
  ipAddress: z.string().nullish(),
  userAgent: z.string().nullish(),
  createdAt: z.string().min(1),
}) satisfies z.ZodType<Omit<ApiAuditLog, "metadata" | "oldValue" | "newValue">>;

export function normalizeAuditLog(data: unknown): AuditLog {
  const result = apiAuditLogSchema.safeParse(data);

  if (!result.success) {
    throw new Error(`Log de auditoria fora do contrato da API: ${z.prettifyError(result.error)}`);
  }

  const log = result.data;

  return {
    id: log.id,
    action: log.action,
    entity: toAuditEntity(log.entity),
    entityId: log.entityId ?? undefined,
    userId: log.userId ?? undefined,
    companyId: log.companyId,
    metadata: log.metadata ?? undefined,
    ipAddress: log.ipAddress ?? undefined,
    userAgent: log.userAgent ?? undefined,
    createdAt: log.createdAt,
  };
}
