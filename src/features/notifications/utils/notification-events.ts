import { pushNotification } from "@/features/notifications/services/notification-service";
import type { CreateNotificationInput } from "@/features/notifications/types/notification";

function isDemoAuthEnabledFromEnv(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH === "true";
}

/**
 * Registra notificação persistente (activity feed) — complementa toasts efêmeros.
 * Chamado a partir de mutations e exportações no cliente.
 */
export function recordNotificationEvent(input: CreateNotificationInput): void {
  if (typeof window === "undefined") return;

  pushNotification(input, isDemoAuthEnabledFromEnv());
}
