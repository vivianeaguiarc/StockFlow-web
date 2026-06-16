import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";

export type AuditFilters = {
  page: number;
  limit: number;
  action?: AuditAction;
  entity?: AuditEntity;
  user?: string;
  startDate?: string;
  endDate?: string;
};

export const DEFAULT_AUDIT_LIMIT = 10;

export const AUDIT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function createDefaultAuditFilters(): AuditFilters {
  return {
    page: 1,
    limit: DEFAULT_AUDIT_LIMIT,
  };
}

const VALID_ACTIONS: AuditAction[] = [
  "CREATE",
  "UPDATE",
  "DELETE",
  "LOGIN",
  "LOGOUT",
  "READ",
  "EXPORT",
  "OTHER",
];

const VALID_ENTITIES: AuditEntity[] = [
  "PRODUCT",
  "CATEGORY",
  "INVENTORY_MOVEMENT",
  "USER",
  "AUTH",
  "COMPANY",
  "OTHER",
];

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseEnumValue<T extends string>(value: string | null, allowed: T[]): T | undefined {
  if (!value?.trim()) return undefined;

  const normalized = value.trim().toUpperCase() as T;

  return allowed.includes(normalized) ? normalized : undefined;
}

function parseDateParam(value: string | null): string | undefined {
  if (!value?.trim()) return undefined;

  const trimmed = value.trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  return undefined;
}

export function parseAuditFiltersFromSearchParams(searchParams: URLSearchParams): AuditFilters {
  const filters: AuditFilters = {
    page: parsePositiveInt(searchParams.get("page"), 1),
    limit: parsePositiveInt(searchParams.get("limit"), DEFAULT_AUDIT_LIMIT),
  };

  const action = parseEnumValue(searchParams.get("action"), VALID_ACTIONS);
  if (action) filters.action = action;

  const entity = parseEnumValue(searchParams.get("entity"), VALID_ENTITIES);
  if (entity) filters.entity = entity;

  const user = searchParams.get("user")?.trim();
  if (user) filters.user = user;

  const startDate = parseDateParam(searchParams.get("startDate"));
  if (startDate) filters.startDate = startDate;

  const endDate = parseDateParam(searchParams.get("endDate"));
  if (endDate) filters.endDate = endDate;

  return filters;
}

export function auditFiltersToSearchParams(filters: AuditFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.page > 1) params.set("page", String(filters.page));
  if (filters.limit !== DEFAULT_AUDIT_LIMIT) params.set("limit", String(filters.limit));
  if (filters.action) params.set("action", filters.action);
  if (filters.entity) params.set("entity", filters.entity);
  if (filters.user?.trim()) params.set("user", filters.user.trim());
  if (filters.startDate) params.set("startDate", filters.startDate);
  if (filters.endDate) params.set("endDate", filters.endDate);

  return params;
}

export function serializeAuditFilters(filters: AuditFilters): AuditFilters {
  const serialized = createDefaultAuditFilters();

  serialized.page = filters.page;
  serialized.limit = filters.limit;

  if (filters.action) serialized.action = filters.action;
  if (filters.entity) serialized.entity = filters.entity;
  if (filters.user?.trim()) serialized.user = filters.user.trim();
  if (filters.startDate) serialized.startDate = filters.startDate;
  if (filters.endDate) serialized.endDate = filters.endDate;

  return serialized;
}

export function hasActiveAuditFilters(filters: AuditFilters): boolean {
  return Boolean(
    filters.action ||
    filters.entity ||
    filters.user?.trim() ||
    filters.startDate ||
    filters.endDate,
  );
}
