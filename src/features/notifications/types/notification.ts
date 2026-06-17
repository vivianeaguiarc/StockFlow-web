export type NotificationType = "SUCCESS" | "INFO" | "WARNING" | "ERROR";

export type NotificationPriority = "LOW" | "MEDIUM" | "HIGH";

export type NotificationSource =
  | "products"
  | "categories"
  | "inventory"
  | "audit"
  | "export"
  | "system";

export type Notification = {
  id: string;
  title: string;
  description: string;
  type: NotificationType;
  priority: NotificationPriority;
  source: NotificationSource;
  read: boolean;
  createdAt: string;
  href?: string;
};

export type CreateNotificationInput = {
  title: string;
  description: string;
  type: NotificationType;
  priority?: NotificationPriority;
  source: NotificationSource;
  href?: string;
};

export type NotificationReadFilter = "all" | "read" | "unread";
