"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui";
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
  const t = useTranslations("common");

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full max-w-full border-b border-border/80 bg-surface/80 backdrop-blur-md",
        "pt-[env(safe-area-inset-top)]",
        className,
      )}
    >
      <div className="mx-auto flex min-h-14 w-full max-w-full items-center gap-3 px-3 sm:min-h-16 sm:px-4 md:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 lg:flex-none">
          <Button
            variant="outline"
            size="sm"
            className="size-10 shrink-0 px-0 lg:hidden"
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
            <p className="truncate text-sm font-semibold leading-tight text-foreground">
              {t("appName")}
            </p>
          </div>

          {isDemoMode ? (
            <span
              className="hidden shrink-0 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning lg:inline"
              title="Dados simulados para demonstração — sem dependência da API"
            >
              Demo Mode
            </span>
          ) : null}
        </div>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <LanguageSwitcher compact />
          <TenantSwitcher compact />
          <RealtimeStatusBadge compact />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {isDemoMode ? (
            <span
              className="inline-flex size-2 shrink-0 rounded-full bg-warning lg:hidden"
              title="Modo demo ativo"
              aria-label="Modo demo ativo"
            />
          ) : null}

          <div className="lg:hidden">
            <RealtimeStatusBadge iconOnly />
          </div>

          <NotificationBell className="size-10 shrink-0 px-0" />
          <ThemeToggle className="size-10 shrink-0" />
        </div>
      </div>
    </header>
  );
}
