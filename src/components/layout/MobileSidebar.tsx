"use client";

import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

import { SidebarNav } from "./SidebarNav";
import { StockFlowLogo } from "./StockFlowLogo";
import { UserMenu } from "./UserMenu";

export interface MobileSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSidebar({ open, onOpenChange }: MobileSidebarProps) {
  const handleClose = () => onOpenChange(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-label="Fechar menu"
        onClick={handleClose}
      />

      <aside
        className={cn(
          "absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-border bg-sidebar shadow-xl",
        )}
        aria-label="Menu de navegação"
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <StockFlowLogo />
          <Button variant="ghost" size="sm" onClick={handleClose} aria-label="Fechar menu">
            <span aria-hidden="true">×</span>
          </Button>
        </div>
        <SidebarNav onNavigate={handleClose} />
        <div className="mt-auto w-full shrink-0">
          <UserMenu variant="sidebar" />
        </div>
      </aside>
    </div>
  );
}
