"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";

import { Button, Input } from "@/components/ui";
import { NotificationItem } from "@/features/notifications/components/NotificationItem";
import { useNotificationFilters } from "@/features/notifications/hooks/use-notification-filters";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";
import type {
  NotificationReadFilter,
  NotificationSource,
  NotificationType,
} from "@/features/notifications/types/notification";

const NOTIFICATION_TYPES: NotificationType[] = ["SUCCESS", "INFO", "WARNING", "ERROR"];
const NOTIFICATION_SOURCES: NotificationSource[] = [
  "products",
  "categories",
  "inventory",
  "audit",
  "export",
  "system",
];

export function NotificationsPage() {
  const t = useTranslations("notifications");
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { filters, setFilters, filteredNotifications, resetFilters } =
    useNotificationFilters(notifications);

  const readFilterOptions = useMemo(
    () =>
      [
        { value: "all" as const, label: t("filters.all") },
        { value: "unread" as const, label: t("filters.unread") },
        { value: "read" as const, label: t("filters.read") },
      ] satisfies { value: NotificationReadFilter; label: string }[],
    [t],
  );

  const typeFilterOptions = useMemo(
    () => [
      { value: "all" as const, label: t("filters.allTypes") },
      ...NOTIFICATION_TYPES.map((value) => ({
        value,
        label: t(`types.${value}`),
      })),
    ],
    [t],
  );

  const sourceFilterOptions = useMemo(
    () => [
      { value: "all" as const, label: t("filters.allSources") },
      ...NOTIFICATION_SOURCES.map((value) => ({
        value,
        label: t(`sources.${value}`),
      })),
    ],
    [t],
  );

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.readFilter !== "all" ||
    filters.typeFilter !== "all" ||
    filters.sourceFilter !== "all";

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-primary">{t("eyebrow")}</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
        </div>

        {unreadCount > 0 ? (
          <Button type="button" variant="outline" size="sm" onClick={markAllAsRead}>
            {t("markAllRead")}
          </Button>
        ) : null}
      </header>

      <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Input
            type="search"
            placeholder={t("searchPlaceholder")}
            value={filters.search}
            onChange={(event) =>
              setFilters((current) => ({ ...current, search: event.target.value }))
            }
            aria-label={t("searchAria")}
          />

          <select
            className="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground"
            value={filters.readFilter}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                readFilter: event.target.value as NotificationReadFilter,
              }))
            }
            aria-label={t("filterReadAria")}
          >
            {readFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground"
            value={filters.typeFilter}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                typeFilter: event.target.value as NotificationType | "all",
              }))
            }
            aria-label={t("filterTypeAria")}
          >
            {typeFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground"
            value={filters.sourceFilter}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                sourceFilter: event.target.value as NotificationSource | "all",
              }))
            }
            aria-label={t("filterSourceAria")}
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
              {t("filters.clear")}
            </Button>
          </div>
        ) : null}
      </section>

      <section className="rounded-xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            {t("count", { count: filteredNotifications.length })}
            {unreadCount > 0 ? t("unreadTotal", { count: unreadCount }) : ""}
          </p>
        </div>

        {filteredNotifications.length === 0 ? (
          <div className="px-4 py-16 text-center">
            <p className="text-sm font-medium text-foreground">{t("noResultsTitle")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("noResultsDescription")}</p>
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
