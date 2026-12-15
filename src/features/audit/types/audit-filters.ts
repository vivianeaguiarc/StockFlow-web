import { AUDIT_ACTION_VALUES, AUDIT_ENTITY_VALUES } from "@/features/audit/constants/audit-labels";
import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";
import {
  type ListSortConfig,
  parseListSort,
  type SortOrder,
  writeListSort,
} from "@/utils/list-sort";

/** Colunas que a API ordena (`sortBy`); o usuário ela não ordena. */
export type AuditSortField = "createdAt" | "action" | "entity";

export const AUDIT_SORT: ListSortConfig<AuditSortField> = {
  fields: ["createdAt", "action", "entity"],
  defaultSort: { sortBy: "createdAt", sortOrder: "desc" },
};

/**
 * Só os filtros que `GET /v1/audit/logs` aceita. A API não filtra por período
 * nem por nome de usuário (apenas por `userId`).
 */
export type AuditFilters = {
  page: number;
  limit: number;
  action?: AuditAction;
  entity?: Exclude<AuditEntity, "OTHER">;
  sortBy?: AuditSortField;
  sortOrder?: SortOrder;
};

export const DEFAULT_AUDIT_LIMIT = 10;

export const AUDIT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function createDefaultAuditFilters(): AuditFilters {
  return {
    page: 1,
    limit: DEFAULT_AUDIT_LIMIT,
  };
}

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseEnumValue<T extends string>(
  value: string | null,
  allowed: readonly T[],
): T | undefined {
  if (!value?.trim()) return undefined;

  const normalized = value.trim().toUpperCase() as T;

  return allowed.includes(normalized) ? normalized : undefined;
}

export function parseAuditFiltersFromSearchParams(searchParams: URLSearchParams): AuditFilters {
  const filters: AuditFilters = {
    page: parsePositiveInt(searchParams.get("page"), 1),
    limit: parsePositiveInt(searchParams.get("limit"), DEFAULT_AUDIT_LIMIT),
    ...parseListSort(searchParams, AUDIT_SORT),
  };

  const action = parseEnumValue(searchParams.get("action"), AUDIT_ACTION_VALUES);
  if (action) filters.action = action;

  const entity = parseEnumValue(searchParams.get("entity"), AUDIT_ENTITY_VALUES);
  if (entity) filters.entity = entity;

  return filters;
}

export function auditFiltersToSearchParams(filters: AuditFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.page > 1) params.set("page", String(filters.page));
  if (filters.limit !== DEFAULT_AUDIT_LIMIT) params.set("limit", String(filters.limit));
  if (filters.action) params.set("action", filters.action);
  if (filters.entity) params.set("entity", filters.entity);
  writeListSort(params, filters, AUDIT_SORT);

  return params;
}

export function serializeAuditFilters(filters: AuditFilters): AuditFilters {
  const serialized = createDefaultAuditFilters();

  serialized.page = filters.page;
  serialized.limit = filters.limit;
  serialized.sortBy = filters.sortBy ?? AUDIT_SORT.defaultSort.sortBy;
  serialized.sortOrder = filters.sortOrder ?? AUDIT_SORT.defaultSort.sortOrder;

  if (filters.action) serialized.action = filters.action;
  if (filters.entity) serialized.entity = filters.entity;

  return serialized;
}

export function hasActiveAuditFilters(filters: AuditFilters): boolean {
  return Boolean(filters.action || filters.entity);
}
