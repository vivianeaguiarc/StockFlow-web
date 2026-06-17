import * as Sentry from "@sentry/nextjs";

import type { NormalizedApiError } from "@/services/api";

function isSentryConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN);
}

function shouldReportApiError(error: NormalizedApiError): boolean {
  if (error.isNetworkError) return true;
  if (typeof error.statusCode === "number" && error.statusCode >= 500) return true;
  return false;
}

/**
 * Reporta falhas operacionais relevantes sem enviar mensagens, payloads ou tokens.
 */
export function captureSafeApiError(error: NormalizedApiError, context?: string): void {
  if (!isSentryConfigured() || process.env.NODE_ENV !== "production") return;
  if (!shouldReportApiError(error)) return;

  Sentry.captureMessage(context ?? "API operation failed", {
    level: "error",
    tags: {
      statusCode: error.statusCode ? String(error.statusCode) : "unknown",
      isNetworkError: String(Boolean(error.isNetworkError)),
      isSessionExpired: String(Boolean(error.isSessionExpired)),
    },
  });
}

export function captureSafeException(error: unknown, context?: string): void {
  if (!isSentryConfigured()) return;

  Sentry.captureException(error, {
    tags: context ? { context } : undefined,
  });
}
