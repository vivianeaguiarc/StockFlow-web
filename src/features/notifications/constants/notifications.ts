import type {
  NotificationPriority,
  NotificationSource,
  NotificationType,
} from "@/features/notifications/types/notification";

export const NOTIFICATIONS_STORAGE_KEY = "stockflow_notifications";
export const NOTIFICATIONS_DEMO_STORAGE_KEY_PREFIX = "stockflow_notifications_demo";
export const NOTIFICATIONS_DEMO_STORAGE_KEY = "stockflow_notifications_demo_pt-BR";
export const NOTIFICATIONS_CHANGE_EVENT = "stockflow:notifications-change";
export const NOTIFICATIONS_MAX_STORED = 100;
export const NOTIFICATIONS_DRAWER_LIMIT = 12;

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  SUCCESS: "Sucesso",
  INFO: "Informação",
  WARNING: "Atenção",
  ERROR: "Erro",
};

export const NOTIFICATION_PRIORITY_LABELS: Record<NotificationPriority, string> = {
  LOW: "Baixa",
  MEDIUM: "Média",
  HIGH: "Alta",
};

export const NOTIFICATION_SOURCE_LABELS: Record<NotificationSource, string> = {
  products: "Produtos",
  categories: "Categorias",
  inventory: "Estoque",
  audit: "Auditoria",
  export: "Exportação",
  system: "Sistema",
};
