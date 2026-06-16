import type { AuditLog, AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";

import { normalizeSearch, paginate } from "./paginate";
import { DEMO_PROFILE } from "./profile";

type AuditSeed = Omit<AuditLog, "createdAt"> & { createdAt: string };

const DEMO_USER = DEMO_PROFILE.name ?? "Viviane Aguiar";

const AUDIT_SEEDS: AuditSeed[] = [
  {
    id: "audit-001",
    action: "LOGIN",
    entity: "AUTH",
    userId: "demo-user",
    userName: DEMO_USER,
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
    userName: DEMO_USER,
    metadata: { name: "Mouse Gamer RGB", sku: "MS-RGB-001" },
    ipAddress: "177.45.120.10",
    createdAt: "2026-06-16T17:45:00.000Z",
  },
  {
    id: "audit-003",
    action: "UPDATE",
    entity: "PRODUCT",
    entityId: "prod-003",
    userId: "demo-user",
    userName: DEMO_USER,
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
    userName: DEMO_USER,
    metadata: { name: "Produto descontinuado" },
    ipAddress: "177.45.120.10",
    createdAt: "2026-06-16T15:10:00.000Z",
  },
  {
    id: "audit-005",
    action: "CREATE",
    entity: "CATEGORY",
    entityId: "cat-perifericos",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { name: "Periféricos" },
    ipAddress: "177.45.120.10",
    createdAt: "2026-06-16T14:00:00.000Z",
  },
  {
    id: "audit-006",
    action: "CREATE",
    entity: "PRODUCT",
    entityId: "prod-002",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { name: "Teclado Mecânico" },
    createdAt: "2026-06-15T18:20:00.000Z",
  },
  {
    id: "audit-007",
    action: "UPDATE",
    entity: "PRODUCT",
    entityId: "prod-008",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { field: "quantity", from: 8, to: 3 },
    createdAt: "2026-06-15T11:05:00.000Z",
  },
  {
    id: "audit-008",
    action: "CREATE",
    entity: "INVENTORY_MOVEMENT",
    entityId: "mov-001",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { movementType: "ENTRY", quantity: 20 },
    createdAt: "2026-06-15T09:40:00.000Z",
  },
  {
    id: "audit-009",
    action: "UPDATE",
    entity: "CATEGORY",
    entityId: "cat-escritorio",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { field: "description" },
    createdAt: "2026-06-14T16:15:00.000Z",
  },
  {
    id: "audit-010",
    action: "DELETE",
    entity: "PRODUCT",
    entityId: "prod-draft-01",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { reason: "Rascunho descartado" },
    createdAt: "2026-06-14T10:30:00.000Z",
  },
  {
    id: "audit-011",
    action: "LOGIN",
    entity: "AUTH",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { method: "password" },
    createdAt: "2026-06-13T08:00:00.000Z",
  },
  {
    id: "audit-012",
    action: "CREATE",
    entity: "PRODUCT",
    entityId: "prod-005",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { name: "Webcam HD" },
    createdAt: "2026-06-12T17:50:00.000Z",
  },
  {
    id: "audit-013",
    action: "UPDATE",
    entity: "PRODUCT",
    entityId: "prod-012",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { field: "status", to: "out_of_stock" },
    createdAt: "2026-06-12T13:25:00.000Z",
  },
  {
    id: "audit-014",
    action: "CREATE",
    entity: "CATEGORY",
    entityId: "cat-informatica",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { name: "Informática" },
    createdAt: "2026-06-11T15:00:00.000Z",
  },
  {
    id: "audit-015",
    action: "DELETE",
    entity: "CATEGORY",
    entityId: "cat-legacy",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { name: "Categoria obsoleta" },
    createdAt: "2026-06-10T12:10:00.000Z",
  },
  {
    id: "audit-016",
    action: "CREATE",
    entity: "PRODUCT",
    entityId: "prod-006",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { name: "Notebook Pro 15" },
    createdAt: "2026-06-09T09:55:00.000Z",
  },
  {
    id: "audit-017",
    action: "UPDATE",
    entity: "PRODUCT",
    entityId: "prod-011",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { field: "minQuantity", to: 8 },
    createdAt: "2026-06-08T14:40:00.000Z",
  },
  {
    id: "audit-018",
    action: "READ",
    entity: "PRODUCT",
    entityId: "prod-003",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { context: "export_preview" },
    createdAt: "2026-06-07T11:20:00.000Z",
  },
  {
    id: "audit-019",
    action: "CREATE",
    entity: "INVENTORY_MOVEMENT",
    entityId: "mov-015",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { movementType: "EXIT", quantity: 2 },
    createdAt: "2026-06-06T16:05:00.000Z",
  },
  {
    id: "audit-020",
    action: "LOGOUT",
    entity: "AUTH",
    userId: "demo-user",
    userName: DEMO_USER,
    metadata: { sessionDurationMinutes: 42 },
    createdAt: "2026-06-05T19:30:00.000Z",
  },
];

export const DEMO_AUDIT_LOGS: AuditLog[] = AUDIT_SEEDS;

function isWithinDateRange(isoDate: string, startDate?: string, endDate?: string): boolean {
  const day = isoDate.slice(0, 10);
  if (startDate && day < startDate) return false;
  if (endDate && day > endDate) return false;
  return true;
}

export function filterDemoAuditLogs(filters?: AuditFilters): AuditLog[] {
  let items = [...DEMO_AUDIT_LOGS];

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

export function getDemoAuditLogs(filters?: AuditFilters): AuditLogResponse {
  const filtered = filterDemoAuditLogs(filters);
  const page = filters?.page ?? 1;
  const limit = filters?.limit ?? 10;

  return paginate(filtered, page, limit);
}
