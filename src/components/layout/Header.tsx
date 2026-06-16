"use client";

import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

import { UserMenu } from "./UserMenu";

export interface HeaderProps {
  className?: string;
  onMenuClick?: () => void;
}

export function Header({ className, onMenuClick }: HeaderProps) {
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
          <p className="text-sm font-semibold text-foreground">StockFlow</p>
          <p className="text-xs text-muted-foreground">Painel administrativo</p>
        </div>
      </div>

      <UserMenu />
    </header>
  );
}
