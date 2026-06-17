import type { QueryClient } from "@tanstack/react-query";

import { auditKeys } from "@/features/audit/constants/query-keys";
import { categoryKeys } from "@/features/categories/constants/query-keys";
import { dashboardKeys } from "@/features/dashboard/constants/query-keys";
import { stockMovementKeys } from "@/features/inventory/constants/query-keys";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { productKeys } from "@/features/products/constants/query-keys";
import { REALTIME_EVENTS, type RealtimeEventPayload } from "@/services/realtime/realtime-events";

function readString(data: Record<string, unknown> | undefined, key: string): string | undefined {
  const value = data?.[key];
  return typeof value === "string" ? value : undefined;
}

function recordRealtimeNotification(
  payload: RealtimeEventPayload,
  defaults: Parameters<typeof recordNotificationEvent>[0],
): void {
  const data = payload.data;

  recordNotificationEvent({
    ...defaults,
    title: readString(data, "title") ?? defaults.title,
    description: readString(data, "description") ?? defaults.description,
    href: readString(data, "href") ?? defaults.href,
  });
}

/**
 * Aplica invalidação do React Query e notificações persistentes para cada evento realtime.
 * REST continua como fonte de verdade; o socket apenas sinaliza que o cache deve ser atualizado.
 */
export function handleRealtimeEvent(queryClient: QueryClient, payload: RealtimeEventPayload): void {
  switch (payload.event) {
    case REALTIME_EVENTS.PRODUCT_CREATED:
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      recordRealtimeNotification(payload, {
        title: "Produto criado",
        description: "Um novo produto foi registrado no catálogo.",
        type: "SUCCESS",
        priority: "MEDIUM",
        source: "products",
        href: "/products",
      });
      break;

    case REALTIME_EVENTS.PRODUCT_UPDATED:
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      recordRealtimeNotification(payload, {
        title: "Produto atualizado",
        description: "Dados de produto foram alterados em tempo real.",
        type: "SUCCESS",
        priority: "MEDIUM",
        source: "products",
        href: "/products",
      });
      break;

    case REALTIME_EVENTS.PRODUCT_DELETED:
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      recordRealtimeNotification(payload, {
        title: "Produto removido",
        description: "Um produto foi removido do catálogo.",
        type: "WARNING",
        priority: "MEDIUM",
        source: "products",
        href: "/products",
      });
      break;

    case REALTIME_EVENTS.CATEGORY_CREATED:
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      recordRealtimeNotification(payload, {
        title: "Categoria criada",
        description: "Nova categoria disponível no sistema.",
        type: "SUCCESS",
        priority: "MEDIUM",
        source: "categories",
        href: "/categories",
      });
      break;

    case REALTIME_EVENTS.CATEGORY_UPDATED:
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      recordRealtimeNotification(payload, {
        title: "Categoria atualizada",
        description: "Uma categoria foi alterada em tempo real.",
        type: "SUCCESS",
        priority: "LOW",
        source: "categories",
        href: "/categories",
      });
      break;

    case REALTIME_EVENTS.STOCK_MOVEMENT_CREATED:
      void queryClient.invalidateQueries({ queryKey: stockMovementKeys.all });
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      recordRealtimeNotification(payload, {
        title: "Movimentação registrada",
        description: "Nova movimentação de estoque detectada.",
        type: "INFO",
        priority: "MEDIUM",
        source: "inventory",
        href: "/inventory",
      });
      break;

    case REALTIME_EVENTS.LOW_STOCK_ALERT:
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      void queryClient.invalidateQueries({ queryKey: productKeys.all });
      recordRealtimeNotification(payload, {
        title: "Alerta de estoque baixo",
        description: "Um ou mais produtos atingiram o estoque mínimo.",
        type: "WARNING",
        priority: "HIGH",
        source: "products",
        href: "/products",
      });
      break;

    case REALTIME_EVENTS.AUDIT_LOG_CREATED:
      void queryClient.invalidateQueries({ queryKey: auditKeys.all });
      recordRealtimeNotification(payload, {
        title: "Novo log de auditoria",
        description: "Atividade registrada na trilha de auditoria.",
        type: "INFO",
        priority: "LOW",
        source: "audit",
        href: "/audit",
      });
      break;

    case REALTIME_EVENTS.NOTIFICATION_CREATED:
      recordRealtimeNotification(payload, {
        title: "Nova notificação",
        description: "Você recebeu uma atualização do sistema.",
        type: "INFO",
        priority: "MEDIUM",
        source: "system",
        href: "/notifications",
      });
      break;

    default:
      break;
  }
}
