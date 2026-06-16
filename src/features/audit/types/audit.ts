export type AuditAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "LOGIN"
  | "LOGOUT"
  | "READ"
  | "EXPORT"
  | "OTHER";

export type AuditEntity =
  | "PRODUCT"
  | "CATEGORY"
  | "INVENTORY_MOVEMENT"
  | "USER"
  | "AUTH"
  | "COMPANY"
  | "OTHER";

export type AuditLog = {
  id: string;
  action: AuditAction;
  entity: AuditEntity;
  entityId?: string;
  userId?: string;
  userName?: string;
  companyId?: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
};

export type AuditLogResponse = {
  data: AuditLog[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
