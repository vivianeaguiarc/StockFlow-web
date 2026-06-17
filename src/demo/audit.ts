import { buildDemoCategories } from "@/demo/categories";
import { buildDemoStockMovements } from "@/demo/inventory";
import { resolveDemoLocale } from "@/demo/locale";
import { getDemoAuditCopy, getDemoCategoryCopy, getDemoProductName } from "@/demo/messages";
import { buildDemoProducts } from "@/demo/products";
import { DEMO_PROFILE } from "@/demo/profile";
import type { AuditLog, AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";
import type { AppLocale } from "@/i18n/config";

import { normalizeSearch, paginate } from "./paginate";

type AuditSeed = {
  id: string;
  action: AuditAction;
  entity: AuditEntity;
  entityId?: string;
  userId: string;
  metadata?: AuditLog["metadata"];
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
};

function buildAuditSeeds(locale: AppLocale): AuditLog[] {
  const demoUser = DEMO_PROFILE.name ?? "Viviane Aguiar";

  const seeds: AuditSeed[] = [
    {
      id: "audit-001",
      action: "LOGIN",
      entity: "AUTH",
      userId: "demo-user",
      metadata: { method: "demo", success: true },
      ipAddress: "177.45.120.10",
      userAgent: "Mozilla/5.0 (Demo Browser)",
      createdAt: "2026-06-16T18:00:00.000Z",
    },
    {
      id: "audit-002",
      action: "CREATE",
      entity: "PRODUCT",
      entityId: "prod-001",
      userId: "demo-user",
      metadata: { name: getDemoProductName("prod-001", locale), sku: "MS-RGB-001" },
      ipAddress: "177.45.120.10",
      createdAt: "2026-06-16T17:45:00.000Z",
    },
    {
      id: "audit-003",
      action: "UPDATE",
      entity: "PRODUCT",
      entityId: "prod-003",
      userId: "demo-user",
      metadata: { field: "price", from: 1799, to: 1899 },
      ipAddress: "177.45.120.10",
      createdAt: "2026-06-16T16:30:00.000Z",
    },
    {
      id: "audit-004",
      action: "DELETE",
      entity: "PRODUCT",
      entityId: "prod-legacy-99",
      userId: "demo-user",
      metadata: { name: getDemoAuditCopy("discontinuedProduct", locale) },
      ipAddress: "177.45.120.10",
      createdAt: "2026-06-16T15:10:00.000Z",
    },
    {
      id: "audit-005",
      action: "CREATE",
      entity: "CATEGORY",
      entityId: "cat-perifericos",
      userId: "demo-user",
      metadata: { name: getDemoCategoryCopy("cat-perifericos", locale).name },
      ipAddress: "177.45.120.10",
      createdAt: "2026-06-16T14:00:00.000Z",
    },
    {
      id: "audit-006",
      action: "CREATE",
      entity: "PRODUCT",
      entityId: "prod-002",
      userId: "demo-user",
      metadata: { name: getDemoProductName("prod-002", locale) },
      createdAt: "2026-06-15T18:20:00.000Z",
    },
    {
      id: "audit-007",
      action: "UPDATE",
      entity: "PRODUCT",
      entityId: "prod-008",
      userId: "demo-user",
      metadata: { field: "quantity", from: 8, to: 3 },
      createdAt: "2026-06-15T11:05:00.000Z",
    },
    {
      id: "audit-008",
      action: "CREATE",
      entity: "INVENTORY_MOVEMENT",
      entityId: "mov-001",
      userId: "demo-user",
      metadata: { movementType: "ENTRY", quantity: 20 },
      createdAt: "2026-06-15T09:40:00.000Z",
    },
    {
      id: "audit-009",
      action: "UPDATE",
      entity: "CATEGORY",
      entityId: "cat-escritorio",
      userId: "demo-user",
      metadata: { field: "description" },
      createdAt: "2026-06-14T16:15:00.000Z",
    },
    {
      id: "audit-010",
      action: "DELETE",
      entity: "PRODUCT",
      entityId: "prod-draft-01",
      userId: "demo-user",
      metadata: { reason: getDemoAuditCopy("draftDiscarded", locale) },
      createdAt: "2026-06-14T10:30:00.000Z",
    },
    {
      id: "audit-011",
      action: "LOGIN",
      entity: "AUTH",
      userId: "demo-user",
      metadata: { method: "password" },
      createdAt: "2026-06-13T08:00:00.000Z",
    },
    {
      id: "audit-012",
      action: "CREATE",
      entity: "PRODUCT",
      entityId: "prod-005",
      userId: "demo-user",
      metadata: { name: getDemoProductName("prod-005", locale) },
      createdAt: "2026-06-12T17:50:00.000Z",
    },
    {
      id: "audit-013",
      action: "UPDATE",
      entity: "PRODUCT",
      entityId: "prod-012",
      userId: "demo-user",
      metadata: { field: "status", to: "out_of_stock" },
      createdAt: "2026-06-12T13:25:00.000Z",
    },
    {
      id: "audit-014",
      action: "CREATE",
      entity: "CATEGORY",
      entityId: "cat-informatica",
      userId: "demo-user",
      metadata: { name: getDemoCategoryCopy("cat-informatica", locale).name },
      createdAt: "2026-06-11T15:00:00.000Z",
    },
    {
      id: "audit-015",
      action: "DELETE",
      entity: "CATEGORY",
      entityId: "cat-legacy",
      userId: "demo-user",
      metadata: { name: getDemoAuditCopy("obsoleteCategory", locale) },
      createdAt: "2026-06-10T12:10:00.000Z",
    },
    {
      id: "audit-016",
      action: "CREATE",
      entity: "PRODUCT",
      entityId: "prod-006",
      userId: "demo-user",
      metadata: { name: getDemoProductName("prod-006", locale) },
      createdAt: "2026-06-09T09:55:00.000Z",
    },
    {
      id: "audit-017",
      action: "UPDATE",
      entity: "PRODUCT",
      entityId: "prod-011",
      userId: "demo-user",
      metadata: { field: "minQuantity", to: 8 },
      createdAt: "2026-06-08T14:40:00.000Z",
    },
    {
      id: "audit-018",
      action: "READ",
      entity: "PRODUCT",
      entityId: "prod-003",
      userId: "demo-user",
      metadata: { context: "export_preview" },
      createdAt: "2026-06-07T11:20:00.000Z",
    },
    {
      id: "audit-019",
      action: "CREATE",
      entity: "INVENTORY_MOVEMENT",
      entityId: "mov-015",
      userId: "demo-user",
      metadata: { movementType: "EXIT", quantity: 2 },
      createdAt: "2026-06-06T16:05:00.000Z",
    },
    {
      id: "audit-020",
      action: "LOGOUT",
      entity: "AUTH",
      userId: "demo-user",
      metadata: { sessionDurationMinutes: 42 },
      createdAt: "2026-06-05T19:30:00.000Z",
    },
  ];

  return seeds.map((seed) => ({ ...seed, userName: demoUser }));
}

export function buildDemoAuditLogs(locale: AppLocale, tenantId?: string): AuditLog[] {
  const logs = buildAuditSeeds(locale);
  return filterAuditByTenant(logs, locale, tenantId);
}

function filterAuditByTenant(logs: AuditLog[], locale: AppLocale, tenantId?: string): AuditLog[] {
  if (!tenantId) return logs;

  const productIds = new Set(buildDemoProducts(locale, tenantId).map((item) => item.id));
  const categoryIds = new Set(buildDemoCategories(locale, tenantId).map((item) => item.id));
  const movementIds = new Set(buildDemoStockMovements(locale, tenantId).map((item) => item.id));

  return logs.filter((log) => {
    if (log.entity === "AUTH") return true;

    if (log.entity === "PRODUCT" && log.entityId) {
      return productIds.has(log.entityId);
    }

    if (log.entity === "CATEGORY" && log.entityId) {
      return categoryIds.has(log.entityId);
    }

    if (log.entity === "INVENTORY_MOVEMENT" && log.entityId) {
      return movementIds.has(log.entityId);
    }

    return false;
  });
}

/** @deprecated Use buildDemoAuditLogs(locale) */
export const DEMO_AUDIT_LOGS: AuditLog[] = buildDemoAuditLogs("pt-BR");

function isWithinDateRange(isoDate: string, startDate?: string, endDate?: string): boolean {
  const day = isoDate.slice(0, 10);
  if (startDate && day < startDate) return false;
  if (endDate && day > endDate) return false;
  return true;
}

export function filterDemoAuditLogs(
  filters: AuditFilters | undefined,
  locale: AppLocale,
  tenantId?: string,
): AuditLog[] {
  let items = buildDemoAuditLogs(locale, tenantId);

  if (filters?.action) {
    items = items.filter((log) => log.action === filters.action);
  }

  if (filters?.entity) {
    items = items.filter((log) => log.entity === filters.entity);
  }

  if (filters?.user?.trim()) {
    const user = normalizeSearch(filters.user);
    items = items.filter((log) => log.userName?.toLowerCase().includes(user));
  }

  if (filters?.startDate || filters?.endDate) {
    items = items.filter((log) =>
      isWithinDateRange(log.createdAt, filters.startDate, filters.endDate),
    );
  }

  return items;
}

export function getDemoAuditLogs(
  filters?: AuditFilters,
  locale?: string,
  tenantId?: string,
): AuditLogResponse {
  const resolvedLocale = resolveDemoLocale(locale);
  const filtered = filterDemoAuditLogs(filters, resolvedLocale, tenantId);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}
