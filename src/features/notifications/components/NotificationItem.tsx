"use client";

import Link from "next/link";

import { NotificationTypeIcon } from "@/features/notifications/components/NotificationTypeIcon";
import {
  NOTIFICATION_PRIORITY_LABELS,
  NOTIFICATION_SOURCE_LABELS,
} from "@/features/notifications/constants/notifications";
import type { Notification } from "@/features/notifications/types/notification";
import { formatNotificationDate } from "@/features/notifications/utils/format-notification-date";
import { cn } from "@/utils/cn";

type NotificationItemProps = {
  notification: Notification;
  onMarkAsRead?: (id: string) => void;
  compact?: boolean;
};

export function NotificationItem({
  notification,
  onMarkAsRead,
  compact = false,
}: NotificationItemProps) {
  const handleClick = () => {
    if (!notification.read) {
      onMarkAsRead?.(notification.id);
    }
  };

  const content = (
    <div
      className={cn(
        "flex gap-3 rounded-lg border border-transparent px-3 py-3 transition-colors",
        !notification.read &&
          "border-primary-100 bg-primary-50/60 dark:border-primary-900/40 dark:bg-primary-950/30",
        notification.href && "hover:bg-surface-100 dark:hover:bg-surface-800/60",
      )}
    >
      <NotificationTypeIcon type={notification.type} className="mt-0.5" />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              "text-sm text-surface-900 dark:text-surface-100",
              !notification.read ? "font-semibold" : "font-medium",
            )}
          >
            {!notification.read && (
              <span
                className="mr-1.5 inline-block size-2 rounded-full bg-red-500 align-middle"
                aria-hidden
              />
            )}
            {notification.title}
          </p>
          {!compact && (
            <span className="shrink-0 text-xs text-surface-500">
              {formatNotificationDate(notification.createdAt)}
            </span>
          )}
        </div>

        <p className="mt-1 text-sm text-surface-600 dark:text-surface-400">
          {notification.description}
        </p>

        {compact && (
          <p className="mt-1 text-xs text-surface-500">
            {formatNotificationDate(notification.createdAt)}
          </p>
        )}

        {!compact && (
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-surface-500">
            <span>{NOTIFICATION_SOURCE_LABELS[notification.source]}</span>
            <span aria-hidden>·</span>
            <span>{NOTIFICATION_PRIORITY_LABELS[notification.priority]}</span>
            <span aria-hidden>·</span>
            <span>{notification.read ? "Lida" : "Não lida"}</span>
          </div>
        )}
      </div>
    </div>
  );

  if (notification.href) {
    return (
      <Link href={notification.href} onClick={handleClick} className="block">
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={handleClick} className="block w-full text-left">
      {content}
    </button>
  );
}
