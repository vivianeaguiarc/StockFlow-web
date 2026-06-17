"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui";
import { DemoRoleSelector } from "@/features/auth/components/DemoRoleSelector";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { useSession } from "@/features/auth/hooks/use-session";
import { NotificationBell } from "@/features/notifications/components/NotificationBell";
import { TenantSwitcher } from "@/features/tenant/components/TenantSwitcher";
import { cn } from "@/utils/cn";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { RealtimeStatusBadge } from "./RealtimeStatusBadge";
import { ThemeToggle } from "./ThemeToggle";

export interface HeaderProps {
  className?: string;
  onMenuClick?: () => void;
}

export function Header({ className, onMenuClick }: HeaderProps) {
  const { isDemoMode } = useSession();
  const { roleLabel } = usePermissions();
  const t = useTranslations("common");

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border/80 bg-surface/80 px-4 backdrop-blur-md md:px-6",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          className="lg:hidden"
          onClick={onMenuClick}
          aria-label="Abrir menu de navegação"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </Button>

        <div className="lg:hidden">
          <p className="text-sm font-semibold text-foreground">{t("appName")}</p>
          <p className="text-xs text-muted-foreground">{t("adminPanel")}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isDemoMode ? (
          <span
            className="rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning"
            title="Dados simulados para demonstração — sem dependência da API"
          >
            Demo Mode
          </span>
        ) : null}

        <LanguageSwitcher compact className="hidden sm:inline-flex" />

        <TenantSwitcher />

        {isDemoMode ? <DemoRoleSelector /> : null}

        {roleLabel ? (
          <span
            className="hidden rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary sm:inline"
            title="Perfil de acesso atual"
          >
            {roleLabel}
          </span>
        ) : null}

        <RealtimeStatusBadge />

        <NotificationBell />

        <ThemeToggle />
      </div>
    </header>
  );
}
