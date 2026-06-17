"use client";

import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type AppErrorFallbackProps = {
  title?: string;
  description?: string;
  retryLabel?: string;
  digest?: string;
  onRetry?: () => void;
  className?: string;
};

function resolveLocaleCopy() {
  if (typeof document === "undefined") {
    return {
      title: "Algo deu errado",
      description: "Ocorreu um erro inesperado. Tente novamente ou volte mais tarde.",
      retryLabel: "Tentar novamente",
    };
  }

  const locale = document.documentElement.lang?.toLowerCase() ?? "pt-br";

  if (locale.startsWith("en")) {
    return {
      title: "Something went wrong",
      description: "An unexpected error occurred. Please try again or come back later.",
      retryLabel: "Try again",
    };
  }

  return {
    title: "Algo deu errado",
    description: "Ocorreu um erro inesperado. Tente novamente ou volte mais tarde.",
    retryLabel: "Tentar novamente",
  };
}

export function AppErrorFallback({
  title,
  description,
  retryLabel,
  digest,
  onRetry,
  className,
}: AppErrorFallbackProps) {
  const copy = resolveLocaleCopy();

  return (
    <div
      className={cn(
        "flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6 text-center",
        className,
      )}
      role="alert"
    >
      <div className="flex max-w-lg flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {title ?? copy.title}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description ?? copy.description}
        </p>
        {digest ? (
          <p className="text-xs text-muted-foreground/80">
            {document.documentElement.lang?.startsWith("en") ? "Reference" : "Referência"}: {digest}
          </p>
        ) : null}
      </div>

      {onRetry ? (
        <Button type="button" onClick={onRetry}>
          {retryLabel ?? copy.retryLabel}
        </Button>
      ) : null}
    </div>
  );
}
