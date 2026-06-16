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
        "flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-background px-4 md:px-6",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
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

        <div className="lg:hidden">
          <span className="text-base font-semibold text-foreground">StockFlow</span>
        </div>
      </div>

      <UserMenu />
    </header>
  );
}
