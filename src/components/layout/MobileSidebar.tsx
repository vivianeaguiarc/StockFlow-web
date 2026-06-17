"use client";

import { useCallback, useEffect, useRef } from "react";

import { Button } from "@/components/ui";
import { DemoRoleSelector } from "@/features/auth/components/DemoRoleSelector";
import { useSession } from "@/features/auth/hooks/use-session";
import { TenantSwitcher } from "@/features/tenant/components/TenantSwitcher";
import { cn } from "@/utils/cn";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { SidebarNav } from "./SidebarNav";
import { StockFlowLogo } from "./StockFlowLogo";
import { UserMenu } from "./UserMenu";

export interface MobileSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSidebar({ open, onOpenChange }: MobileSidebarProps) {
  const { isDemoMode } = useSession();
  const panelRef = useRef<HTMLElement>(null);
  const handleClose = useCallback(() => onOpenChange(false), [onOpenChange]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [handleClose, open]);

  useEffect(() => {
    if (!open || !panelRef.current) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select, [tabindex]:not([tabindex="-1"])',
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-label="Fechar menu"
        onClick={handleClose}
      />

      <aside
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "absolute inset-y-0 left-0 flex w-[min(18rem,88vw)] flex-col border-r border-border bg-sidebar shadow-xl outline-none",
          "animate-in slide-in-from-left duration-200",
          "pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]",
        )}
        aria-label="Menu de navegação"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
          <div className="flex min-w-0 flex-col gap-1">
            <StockFlowLogo />
            {isDemoMode ? (
              <span className="w-fit rounded-full border border-warning/30 bg-warning/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-warning">
                Demo Mode
              </span>
            ) : null}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="size-11 shrink-0 px-0"
            onClick={handleClose}
            aria-label="Fechar menu"
          >
            <span className="text-xl leading-none" aria-hidden="true">
              ×
            </span>
          </Button>
        </div>

        <SidebarNav onNavigate={handleClose} />

        <div className="border-t border-border px-4 py-3 lg:hidden">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Preferências
          </p>
          <div className="flex flex-col gap-3">
            <TenantSwitcher />
            <LanguageSwitcher />
          </div>
        </div>

        {isDemoMode ? (
          <div className="border-t border-border px-4 py-3 lg:hidden">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Perfil demo
            </p>
            <DemoRoleSelector />
          </div>
        ) : null}

        <div className="mt-auto w-full shrink-0">
          <UserMenu variant="sidebar" />
        </div>
      </aside>
    </div>
  );
}
