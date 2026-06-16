import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/utils/cn";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
  icon?: ReactNode;
  onDismiss?: () => void;
}

const variantStyles: Record<AlertVariant, string> = {
  info: "border-info/25 bg-info/8 text-foreground [&_[data-alert-icon-wrap]]:bg-info/15 [&_[data-alert-icon-wrap]]:text-info",
  success:
    "border-success/25 bg-success/8 text-foreground [&_[data-alert-icon-wrap]]:bg-success/15 [&_[data-alert-icon-wrap]]:text-success",
  warning:
    "border-warning/25 bg-warning/8 text-foreground [&_[data-alert-icon-wrap]]:bg-warning/15 [&_[data-alert-icon-wrap]]:text-warning",
  error:
    "border-destructive/25 bg-destructive/8 text-foreground [&_[data-alert-icon-wrap]]:bg-destructive/15 [&_[data-alert-icon-wrap]]:text-destructive",
};

const defaultIcons: Record<AlertVariant, string> = {
  info: "ℹ",
  success: "✓",
  warning: "⚠",
  error: "✕",
};

export function Alert({
  variant = "info",
  title,
  icon,
  onDismiss,
  className,
  children,
  ...props
}: AlertProps) {
  const role = variant === "error" || variant === "warning" ? "alert" : "status";

  return (
    <div
      role={role}
      aria-live={role === "alert" ? "assertive" : "polite"}
      className={cn(
        "relative flex gap-3 rounded-xl border p-4 text-sm shadow-sm",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      <span
        data-alert-icon-wrap
        className="flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold"
        aria-hidden="true"
      >
        {icon ?? defaultIcons[variant]}
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1 pr-6">
        {title ? <p className="font-semibold leading-snug text-foreground">{title}</p> : null}
        {children ? (
          <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
        ) : null}
      </div>

      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className={cn(
            "absolute right-3 top-3 rounded-md p-1",
            "text-muted-foreground transition-colors hover:bg-background/60 hover:text-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
          aria-label="Fechar alerta"
        >
          <span aria-hidden="true">×</span>
        </button>
      ) : null}
    </div>
  );
}
