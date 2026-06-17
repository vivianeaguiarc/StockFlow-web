"use client";

import { useTranslations } from "next-intl";

import { ExecutiveIndicatorLegend } from "@/features/dashboard/components/executive/ExecutiveIndicatorBadge";
import { ExecutiveKpiGrid } from "@/features/dashboard/components/executive/ExecutiveKpiGrid";
import { ExecutiveSummary } from "@/features/dashboard/components/executive/ExecutiveSummary";
import { InventoryValueChart } from "@/features/dashboard/components/executive/InventoryValueChart";
import { MovementTrendChart } from "@/features/dashboard/components/executive/MovementTrendChart";
import { RiskChart } from "@/features/dashboard/components/executive/RiskChart";
import { TopProductsChart } from "@/features/dashboard/components/executive/TopProductsChart";
import type { ExecutiveDashboardData } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

export type ExecutiveDashboardSectionProps = {
  executive?: ExecutiveDashboardData;
  isLoading?: boolean;
  isFetching?: boolean;
  className?: string;
};

export function ExecutiveDashboardSection({
  executive,
  isLoading = false,
  isFetching = false,
  className,
}: ExecutiveDashboardSectionProps) {
  const t = useTranslations("dashboard");

  return (
    <section className={cn("flex min-w-0 flex-col gap-6", className)}>
      <div className="flex min-w-0 flex-col gap-3 border-b border-border/70 pb-6">
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-primary">{t("executiveEyebrow")}</p>
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {t("executiveTitle")}
            </h2>
            <p className="max-w-3xl text-sm text-muted-foreground">{t("executiveDescription")}</p>
          </div>
          <ExecutiveIndicatorLegend className="shrink-0" />
        </div>
      </div>

      <ExecutiveKpiGrid kpis={executive?.kpis} isLoading={isLoading} isFetching={isFetching} />

      <ExecutiveSummary insights={executive?.insights} isLoading={isLoading} />

      <div className="grid min-w-0 gap-6 lg:grid-cols-2">
        <InventoryValueChart
          className="lg:col-span-2"
          data={executive?.charts.inventoryValue}
          isLoading={isLoading}
        />
        <TopProductsChart data={executive?.charts.topProducts} isLoading={isLoading} />
        <MovementTrendChart data={executive?.charts.movementTrend} isLoading={isLoading} />
        <RiskChart className="lg:col-span-2" data={executive?.charts.risk} isLoading={isLoading} />
      </div>
    </section>
  );
}
