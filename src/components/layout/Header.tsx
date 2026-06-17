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
        "sticky top-0 z-30 flex min-h-16 shrink-0 items-center justify-between gap-2 border-b border-border/80 bg-surface/80 px-3 backdrop-blur-md sm:gap-3 sm:px-4 md:px-6",
        "pt-[env(safe-area-inset-top)]",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Button
          variant="outline"
          size="sm"
          className="size-11 shrink-0 px-0 lg:hidden"
          onClick={onMenuClick}
          aria-label="Abrir menu de navegação"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </Button>

        <div className="min-w-0 lg:hidden">
          <p className="truncate text-sm font-semibold text-foreground">{t("appName")}</p>
          <p className="hidden truncate text-xs text-muted-foreground min-[380px]:block">
            {t("adminPanel")}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 md:gap-2">
        {isDemoMode ? (
          <>
            <span
              className="hidden rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning md:inline"
              title="Dados simulados para demonstração — sem dependência da API"
            >
              Demo Mode
            </span>
            <span
              className="inline-flex size-2.5 shrink-0 rounded-full bg-warning md:hidden"
              title="Modo demo ativo"
              aria-label="Modo demo ativo"
            />
          </>
        ) : null}

        <LanguageSwitcher compact className="hidden sm:inline-flex" />
        <TenantSwitcher compact className="hidden sm:inline-flex" />

        {isDemoMode ? <DemoRoleSelector className="hidden lg:flex" /> : null}

        {roleLabel ? (
          <span
            className="hidden rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary lg:inline"
            title="Perfil de acesso atual"
          >
            {roleLabel}
          </span>
        ) : null}

        <RealtimeStatusBadge compact className="hidden sm:inline-flex" />
        <RealtimeStatusBadge iconOnly className="sm:hidden" />

        <NotificationBell className="size-11 shrink-0 px-0" />

        <ThemeToggle className="size-11 shrink-0" />
      </div>
    </header>
  );
}
