"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/utils/cn";

export interface StockFlowLogoProps {
  showText?: boolean;
  className?: string;
  iconClassName?: string;
}

export function StockFlowLogo({ showText = true, className, iconClassName }: StockFlowLogoProps) {
  const t = useTranslations("common");

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/20",
          iconClassName,
        )}
        aria-hidden="true"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="none">
          <path d="M4 7h16v3H4V7zm0 7h10v3H4v-3zm12 0h4v3h-4v-3z" fill="currentColor" />
        </svg>
      </div>
      {showText ? (
        <div className="flex flex-col">
          <span className="text-base font-semibold leading-none tracking-tight text-foreground">
            {t("appName")}
          </span>
          <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {t("appTagline")}
          </span>
        </div>
      ) : null}
    </div>
  );
}
