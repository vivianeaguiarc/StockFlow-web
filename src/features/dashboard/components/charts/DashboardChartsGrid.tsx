"use client";

import { LowStockChart } from "@/features/dashboard/components/charts/LowStockChart";
import { StockByCategoryChart } from "@/features/dashboard/components/charts/StockByCategoryChart";
import { StockMovementChart } from "@/features/dashboard/components/charts/StockMovementChart";
import type { DashboardChartsData } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

export type DashboardChartsGridProps = {
  charts?: DashboardChartsData;
  isLoading?: boolean;
  className?: string;
};

export function DashboardChartsGrid({
  charts,
  isLoading = false,
  className,
}: DashboardChartsGridProps) {
  return (
    <section className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-1">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Analytics
        </h2>
        <p className="text-sm text-muted-foreground">
          Visualização operacional de estoque, categorias e movimentações.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <StockByCategoryChart
          className="xl:col-span-1"
          data={charts?.stockByCategory}
          isLoading={isLoading}
        />
        <StockMovementChart data={charts?.movementFlow} isLoading={isLoading} />
        <LowStockChart
          className="lg:col-span-2 xl:col-span-1"
          data={charts?.lowStock}
          isLoading={isLoading}
        />
      </div>
    </section>
  );
}
