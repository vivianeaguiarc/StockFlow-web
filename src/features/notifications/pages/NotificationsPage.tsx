"use client";

import { Button, Input } from "@/components/ui";
import { NotificationItem } from "@/features/notifications/components/NotificationItem";
import {
  NOTIFICATION_SOURCE_LABELS,
  NOTIFICATION_TYPE_LABELS,
} from "@/features/notifications/constants/notifications";
import { useNotificationFilters } from "@/features/notifications/hooks/use-notification-filters";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";
import type {
  NotificationReadFilter,
  NotificationSource,
  NotificationType,
} from "@/features/notifications/types/notification";

const readFilterOptions: { value: NotificationReadFilter; label: string }[] = [
  { value: "all", label: "Todas" },
  { value: "unread", label: "Não lidas" },
  { value: "read", label: "Lidas" },
];

const typeFilterOptions: { value: NotificationType | "all"; label: string }[] = [
  { value: "all", label: "Todos os tipos" },
  ...(Object.entries(NOTIFICATION_TYPE_LABELS) as [NotificationType, string][]).map(
    ([value, label]) => ({ value, label }),
  ),
];

const sourceFilterOptions: { value: NotificationSource | "all"; label: string }[] = [
  { value: "all", label: "Todas as origens" },
  ...(Object.entries(NOTIFICATION_SOURCE_LABELS) as [NotificationSource, string][]).map(
    ([value, label]) => ({ value, label }),
  ),
];

export function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { filters, setFilters, filteredNotifications, resetFilters } =
    useNotificationFilters(notifications);

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.readFilter !== "all" ||
    filters.typeFilter !== "all" ||
    filters.sourceFilter !== "all";

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-primary">Activity Feed</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Central de Notificações
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Histórico persistente de eventos do sistema — produtos, categorias, estoque, auditoria e
            exportações. Complementa os toasts efêmeros com um feed consultável a qualquer momento.
          </p>
        </div>

        {unreadCount > 0 ? (
          <Button type="button" variant="outline" size="sm" onClick={markAllAsRead}>
            Marcar todas como lidas
          </Button>
        ) : null}
      </header>

      <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Input
            type="search"
            placeholder="Buscar por título ou descrição..."
            value={filters.search}
            onChange={(event) =>
              setFilters((current) => ({ ...current, search: event.target.value }))
            }
            aria-label="Buscar notificações"
          />

          <select
            className="h-10 rounded-md border border-border bg-surface px-3 text-sm text-foreground"
            value={filters.readFilter}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                readFilter: event.target.value as NotificationReadFilter,
              }))
            }
            aria-label="Filtrar por status de leitura"
          >
            {readFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="h-10 rounded-md border border-border bg-surface px-3 text-sm text-foreground"
            value={filters.typeFilter}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                typeFilter: event.target.value as NotificationType | "all",
              }))
            }
            aria-label="Filtrar por tipo"
          >
            {typeFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="h-10 rounded-md border border-border bg-surface px-3 text-sm text-foreground"
            value={filters.sourceFilter}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                sourceFilter: event.target.value as NotificationSource | "all",
              }))
            }
            aria-label="Filtrar por origem"
          >
            {sourceFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters ? (
          <div className="flex justify-end">
            <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
              Limpar filtros
            </Button>
          </div>
        ) : null}
      </section>

      <section className="rounded-xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            {filteredNotifications.length}{" "}
            {filteredNotifications.length === 1 ? "notificação" : "notificações"}
            {unreadCount > 0 ? ` · ${unreadCount} não lidas no total` : ""}
          </p>
        </div>

        {filteredNotifications.length === 0 ? (
          <div className="px-4 py-16 text-center">
            <p className="text-sm font-medium text-foreground">Nenhum resultado</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Ajuste os filtros ou aguarde novos eventos do sistema.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {filteredNotifications.map((notification) => (
              <li key={notification.id}>
                <NotificationItem notification={notification} onMarkAsRead={markAsRead} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
