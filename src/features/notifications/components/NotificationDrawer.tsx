"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect } from "react";
import { createPortal } from "react-dom";

import { Button } from "@/components/ui";
import { NotificationItem } from "@/features/notifications/components/NotificationItem";
import { NOTIFICATIONS_DRAWER_LIMIT } from "@/features/notifications/constants/notifications";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";
import { Link } from "@/i18n/routing";
import { cn } from "@/utils/cn";

type NotificationDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function NotificationDrawer({ open, onOpenChange }: NotificationDrawerProps) {
  const t = useTranslations("notifications");
  const tCommon = useTranslations("common");
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  const recentNotifications = notifications.slice(0, NOTIFICATIONS_DRAWER_LIMIT);

  const handleClose = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [handleClose, open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[1400] flex justify-end" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        aria-label={tCommon("close")}
        onClick={handleClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t("drawerAria")}
        className={cn(
          "relative flex h-full w-full max-w-none flex-col border-l border-border bg-surface shadow-2xl sm:max-w-md",
          "animate-in slide-in-from-right duration-200",
          "pb-[env(safe-area-inset-bottom)]",
        )}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <div>
            <h2 className="text-lg font-semibold text-foreground">{t("drawerTitle")}</h2>
            <p className="text-sm text-muted-foreground">
              {unreadCount > 0 ? t("drawerUnread", { count: unreadCount }) : t("drawerAllRead")}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 ? (
              <Button type="button" variant="ghost" size="sm" onClick={markAllAsRead}>
                {t("drawerMarkAll")}
              </Button>
            ) : null}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-10"
              onClick={handleClose}
              aria-label={tCommon("close")}
            >
              {tCommon("close")}
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-2 py-2">
          {recentNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 px-4 py-16 text-center">
              <p className="text-sm font-medium text-foreground">{t("drawerEmptyTitle")}</p>
              <p className="text-sm text-muted-foreground">{t("drawerEmptyDescription")}</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-1">
              {recentNotifications.map((notification) => (
                <li key={notification.id}>
                  <NotificationItem notification={notification} onMarkAsRead={markAsRead} compact />
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="shrink-0 border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Link
            href="/notifications"
            onClick={handleClose}
            className="text-sm font-medium text-primary hover:underline"
          >
            {t("drawerViewAll")}
          </Link>
        </footer>
      </aside>
    </div>,
    document.body,
  );
}
