"use client";

import { useTranslations } from "next-intl";

import { Badge, Card } from "@/components/ui";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { useSession } from "@/features/auth/hooks/use-session";

function getInitials(name?: string): string {
  if (!name?.trim()) return "??";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export function DemoProfileCard() {
  const t = useTranslations("profile");
  const { user, isDemoMode } = useSession();
  const { roleLabel } = usePermissions();

  if (!isDemoMode || !user) return null;

  return (
    <Card padding="lg" className="ring-1 ring-border/60">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <div
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary"
          aria-hidden="true"
        >
          {getInitials(user.name)}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-foreground">{user.name ?? t("demoUser")}</h2>
            {roleLabel ? (
              <Badge variant="secondary" size="sm">
                {roleLabel}
              </Badge>
            ) : null}
          </div>
          {user.email ? (
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          ) : null}
          <p className="text-xs text-muted-foreground">{t("demoDescription")}</p>
        </div>
      </div>
    </Card>
  );
}
