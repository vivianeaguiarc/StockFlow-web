import { toast } from "sonner";

import { TOAST_MESSAGES } from "@/components/feedback/toast-messages";
import type { NormalizedApiError } from "@/services/api";
import { normalizeApiError } from "@/services/api";

export { TOAST_MESSAGES };

function isNormalizedApiError(error: unknown): error is NormalizedApiError {
  return (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as NormalizedApiError).message === "string"
  );
}

export function showSuccess(message: string) {
  toast.success(message);
}

export function showError(message: string) {
  toast.error(message);
}

export function showWarning(message: string) {
  toast.warning(message);
}

export function showInfo(message: string) {
  toast.info(message);
}

/**
 * Exibe toast de erro a partir de falhas de API já normalizadas ou brutas.
 * Usa `sanitize-api-error` quando o erro ainda não foi normalizado.
 */
export function showApiError(
  error: unknown,
  resolveMessage?: (error: NormalizedApiError) => string,
  fallbackMessage: string = TOAST_MESSAGES.generic.actionFailed,
) {
  const normalized = isNormalizedApiError(error) ? error : normalizeApiError(error);
  const message = resolveMessage?.(normalized) ?? normalized.message ?? fallbackMessage;

  showError(message);
}
