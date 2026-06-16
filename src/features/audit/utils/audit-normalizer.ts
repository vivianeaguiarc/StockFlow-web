import type { AuditAction, AuditEntity, AuditLog } from "@/features/audit/types/audit";

const VALID_ACTIONS = new Set<AuditAction>([
  "CREATE",
  "UPDATE",
  "DELETE",
  "LOGIN",
  "LOGOUT",
  "READ",
  "EXPORT",
  "OTHER",
]);

const VALID_ENTITIES = new Set<AuditEntity>([
  "PRODUCT",
  "CATEGORY",
  "INVENTORY_MOVEMENT",
  "USER",
  "AUTH",
  "COMPANY",
  "OTHER",
]);

const ACTION_ALIASES: Record<string, AuditAction> = {
  create: "CREATE",
  created: "CREATE",
  insert: "CREATE",
  update: "UPDATE",
  updated: "UPDATE",
  patch: "UPDATE",
  delete: "DELETE",
  deleted: "DELETE",
  remove: "DELETE",
  login: "LOGIN",
  logout: "LOGOUT",
  read: "READ",
  get: "READ",
  export: "EXPORT",
};

const ENTITY_ALIASES: Record<string, AuditEntity> = {
  product: "PRODUCT",
  products: "PRODUCT",
  category: "CATEGORY",
  categories: "CATEGORY",
  inventory_movement: "INVENTORY_MOVEMENT",
  inventorymovement: "INVENTORY_MOVEMENT",
  stock_movement: "INVENTORY_MOVEMENT",
  movement: "INVENTORY_MOVEMENT",
  user: "USER",
  users: "USER",
  auth: "AUTH",
  authentication: "AUTH",
  company: "COMPANY",
  companies: "COMPANY",
};

function normalizeAuditAction(value: unknown): AuditAction {
  if (typeof value !== "string" || !value.trim()) return "OTHER";

  const normalized = value
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");

  if (VALID_ACTIONS.has(normalized as AuditAction)) {
    return normalized as AuditAction;
  }

  const alias = ACTION_ALIASES[value.trim().toLowerCase()];

  return alias ?? "OTHER";
}

function normalizeAuditEntity(value: unknown): AuditEntity {
  if (typeof value !== "string" || !value.trim()) return "OTHER";

  const normalized = value
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");

  if (VALID_ENTITIES.has(normalized as AuditEntity)) {
    return normalized as AuditEntity;
  }

  const alias =
    ENTITY_ALIASES[
      value
        .trim()
        .toLowerCase()
        .replace(/[\s-]+/g, "_")
    ];

  return alias ?? "OTHER";
}

function normalizeMetadata(value: unknown): Record<string, unknown> | undefined {
  if (!value) return undefined;

  if (typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value) as unknown;

      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return { raw: value };
    }
  }

  return undefined;
}

export function normalizeAuditLog(data: unknown): AuditLog {
  if (!data || typeof data !== "object") {
    throw new Error("Formato de log de auditoria inválido retornado pela API.");
  }

  const raw = data as Record<string, unknown>;

  const id = raw.id ?? raw.auditLogId ?? raw.logId;

  if (typeof id !== "string" && typeof id !== "number") {
    throw new Error("Log de auditoria sem identificador válido.");
  }

  const createdAt =
    (typeof raw.createdAt === "string" && raw.createdAt) ||
    (typeof raw.created_at === "string" && raw.created_at) ||
    (typeof raw.timestamp === "string" && raw.timestamp);

  if (!createdAt) {
    throw new Error("Log de auditoria sem data de criação.");
  }

  const userName =
    (typeof raw.userName === "string" && raw.userName.trim()) ||
    (typeof raw.user_name === "string" && raw.user_name.trim()) ||
    (typeof raw.username === "string" && raw.username.trim()) ||
    undefined;

  const entityIdRaw = raw.entityId ?? raw.entity_id ?? raw.resourceId ?? raw.resource_id;
  const userIdRaw = raw.userId ?? raw.user_id;
  const companyIdRaw = raw.companyId ?? raw.company_id;

  return {
    id: String(id),
    action: normalizeAuditAction(raw.action ?? raw.operation ?? raw.event),
    entity: normalizeAuditEntity(raw.entity ?? raw.entityType ?? raw.resource ?? raw.target),
    entityId:
      typeof entityIdRaw === "string" || typeof entityIdRaw === "number"
        ? String(entityIdRaw)
        : undefined,
    userId:
      typeof userIdRaw === "string" || typeof userIdRaw === "number"
        ? String(userIdRaw)
        : undefined,
    userName,
    companyId:
      typeof companyIdRaw === "string" || typeof companyIdRaw === "number"
        ? String(companyIdRaw)
        : undefined,
    metadata: normalizeMetadata(raw.metadata ?? raw.meta ?? raw.details ?? raw.payload),
    ipAddress:
      (typeof raw.ipAddress === "string" && raw.ipAddress) ||
      (typeof raw.ip_address === "string" && raw.ip_address) ||
      undefined,
    userAgent:
      (typeof raw.userAgent === "string" && raw.userAgent) ||
      (typeof raw.user_agent === "string" && raw.user_agent) ||
      undefined,
    createdAt,
  };
}
