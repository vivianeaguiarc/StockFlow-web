import { getNotificationScope } from "@/features/notifications/services/notification-scope";
import { pushNotification } from "@/features/notifications/services/notification-service";
import type { CreateNotificationInput } from "@/features/notifications/types/notification";

/**
 * Registra notificação persistente (activity feed) — complementa toasts efêmeros.
 * Chamado a partir de mutations, exportações e eventos de realtime no cliente.
 * Usa o escopo (usuário, tenant, idioma, demo) desta aba; sem sessão, não grava.
 */
export function recordNotificationEvent(input: CreateNotificationInput): void {
  if (typeof window === "undefined") return;

  pushNotification(input, getNotificationScope());
}
