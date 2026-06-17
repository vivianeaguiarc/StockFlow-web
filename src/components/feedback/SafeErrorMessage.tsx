"use client";

import { useEffect } from "react";

import { Alert } from "@/components/ui";
import { captureSafeApiError } from "@/lib/sentry/capture-safe-error";
import type { NormalizedApiError } from "@/services/api";
import { cn } from "@/utils/cn";

export type SafeErrorMessageProps = {
  error?: NormalizedApiError | null;
  title?: string;
  fallbackMessage?: string;
  resolveMessage?: (error: NormalizedApiError) => string;
  reportToSentry?: boolean;
  sentryContext?: string;
  className?: string;
  compact?: boolean;
};

const DEFAULT_FALLBACK = "Ocorreu um erro inesperado. Tente novamente.";

/**
 * Exibe erros de API de forma segura — nunca renderiza stack traces ou detalhes internos.
 */
export function SafeErrorMessage({
  error,
  title = "Não foi possível concluir a operação",
  fallbackMessage = DEFAULT_FALLBACK,
  resolveMessage,
  reportToSentry = true,
  sentryContext,
  className,
  compact = false,
}: SafeErrorMessageProps) {
  useEffect(() => {
    if (!error || !reportToSentry) return;
    captureSafeApiError(error, sentryContext ?? title);
  }, [error, reportToSentry, sentryContext, title]);

  if (!error) return null;

  const message = resolveMessage?.(error) ?? error.message ?? fallbackMessage;

  if (compact) {
    return (
      <p className={cn("text-sm text-destructive", className)} role="alert">
        {message}
      </p>
    );
  }

  return (
    <Alert variant="error" title={title} className={className}>
      {message}
    </Alert>
  );
}
