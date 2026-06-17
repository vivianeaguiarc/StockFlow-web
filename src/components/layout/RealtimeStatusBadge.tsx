"use client";

import { useRealtime } from "@/hooks/use-realtime";
import type { RealtimeConnectionStatus } from "@/services/realtime/realtime-events";
import { cn } from "@/utils/cn";

const statusConfig: Record<
  RealtimeConnectionStatus,
  { label: string; className: string; dotClassName: string }
> = {
  online: {
    label: "Online",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dotClassName: "bg-emerald-500",
  },
  offline: {
    label: "Offline",
    className: "border-border bg-muted/40 text-muted-foreground",
    dotClassName: "bg-muted-foreground",
  },
  reconnecting: {
    label: "Reconnecting",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dotClassName: "bg-amber-500 animate-pulse",
  },
  disabled: {
    label: "Offline",
    className: "border-border bg-muted/40 text-muted-foreground",
    dotClassName: "bg-muted-foreground",
  },
};

type RealtimeStatusBadgeProps = {
  className?: string;
  compact?: boolean;
  iconOnly?: boolean;
};

export function RealtimeStatusBadge({
  className,
  compact = false,
  iconOnly = false,
}: RealtimeStatusBadgeProps) {
  const { connectionStatus, isFallbackMode, canReconnect, reconnect } = useRealtime();
  const config = statusConfig[connectionStatus];

  const title =
    connectionStatus === "online"
      ? "Conectado ao servidor em tempo real"
      : connectionStatus === "reconnecting"
        ? "Reconectando ao servidor em tempo real"
        : isFallbackMode
          ? "Sem WebSocket — aplicação opera via REST e simulação demo"
          : "Desconectado do servidor em tempo real";

  return (
    <button
      type="button"
      onClick={canReconnect ? reconnect : undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border font-medium",
        iconOnly
          ? "size-11"
          : compact
            ? "gap-1.5 px-2.5 py-1 text-xs"
            : "gap-1.5 px-2.5 py-1 text-xs",
        canReconnect ? "cursor-pointer hover:opacity-90" : "cursor-default",
        config.className,
        className,
      )}
      title={title}
      aria-label={`Status realtime: ${config.label}`}
      disabled={!canReconnect}
    >
      <span
        className={cn("rounded-full", iconOnly ? "size-2.5" : "size-2", config.dotClassName)}
        aria-hidden
      />
      {iconOnly ? null : config.label}
    </button>
  );
}
