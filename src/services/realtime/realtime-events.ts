export const REALTIME_EVENTS = {
  STOCK_MOVEMENT_CREATED: "STOCK_MOVEMENT_CREATED",
  PRODUCT_CREATED: "PRODUCT_CREATED",
  PRODUCT_UPDATED: "PRODUCT_UPDATED",
  PRODUCT_DELETED: "PRODUCT_DELETED",
  CATEGORY_CREATED: "CATEGORY_CREATED",
  CATEGORY_UPDATED: "CATEGORY_UPDATED",
  AUDIT_LOG_CREATED: "AUDIT_LOG_CREATED",
  LOW_STOCK_ALERT: "LOW_STOCK_ALERT",
  NOTIFICATION_CREATED: "NOTIFICATION_CREATED",
} as const;

export type RealtimeEventName = (typeof REALTIME_EVENTS)[keyof typeof REALTIME_EVENTS];

export type RealtimeEventPayload<TData = Record<string, unknown>> = {
  event: RealtimeEventName;
  data?: TData;
  timestamp?: string;
};

export type RealtimeConnectionStatus = "online" | "offline" | "reconnecting" | "disabled";

const realtimeEventNames = new Set<string>(Object.values(REALTIME_EVENTS));

export function isRealtimeEventName(value: unknown): value is RealtimeEventName {
  return typeof value === "string" && realtimeEventNames.has(value);
}

export function parseRealtimeEventPayload(raw: unknown): RealtimeEventPayload | null {
  if (!raw || typeof raw !== "object") return null;

  const record = raw as RealtimeEventPayload;
  if (!isRealtimeEventName(record.event)) return null;

  return {
    event: record.event,
    data: record.data && typeof record.data === "object" ? record.data : undefined,
    timestamp: typeof record.timestamp === "string" ? record.timestamp : undefined,
  };
}
