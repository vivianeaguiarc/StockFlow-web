"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { NotificationDrawer } from "@/features/notifications/components/NotificationDrawer";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";
import { cn } from "@/utils/cn";

type NotificationBellProps = {
  className?: string;
};

export function NotificationBell({ className }: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const { unreadCount } = useNotifications();

  const badgeLabel = unreadCount > 99 ? "99+" : unreadCount > 0 ? String(unreadCount) : undefined;

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={cn("relative", className)}
        aria-label={unreadCount > 0 ? `Notificações, ${unreadCount} não lidas` : "Notificações"}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 17H9m9 0a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2m11 0V11a5 5 0 0 0-10 0v6m5-9V5a2 2 0 1 0-4 0v2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {badgeLabel ? (
          <span className="absolute -right-1 -top-1 flex min-w-[1.125rem] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold leading-none text-white">
            <span className="sr-only">Não lidas: </span>
            {badgeLabel}
          </span>
        ) : null}
      </Button>

      <NotificationDrawer open={open} onOpenChange={setOpen} />
    </>
  );
}
