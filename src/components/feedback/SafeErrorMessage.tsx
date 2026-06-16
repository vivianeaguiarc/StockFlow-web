import { Alert } from "@/components/ui";
import type { NormalizedApiError } from "@/services/api";
import { cn } from "@/utils/cn";

export type SafeErrorMessageProps = {
  error?: NormalizedApiError | null;
  title?: string;
  fallbackMessage?: string;
  resolveMessage?: (error: NormalizedApiError) => string;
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
  className,
  compact = false,
}: SafeErrorMessageProps) {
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
