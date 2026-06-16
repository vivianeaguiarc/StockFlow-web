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
  info: "border-info/30 bg-info/10 text-foreground [&_[data-alert-icon]]:text-info",
  success: "border-success/30 bg-success/10 text-foreground [&_[data-alert-icon]]:text-success",
  warning: "border-warning/30 bg-warning/10 text-foreground [&_[data-alert-icon]]:text-warning",
  error:
    "border-destructive/30 bg-destructive/10 text-foreground [&_[data-alert-icon]]:text-destructive",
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
        "relative flex gap-3 rounded-lg border p-4 text-sm",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      <span data-alert-icon className="mt-0.5 shrink-0 text-base leading-none" aria-hidden="true">
        {icon ?? defaultIcons[variant]}
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? <p className="font-medium leading-none">{title}</p> : null}
        {children ? <div className="text-muted-foreground">{children}</div> : null}
      </div>

      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className={cn(
            "absolute right-2 top-2 rounded-md p-1",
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
