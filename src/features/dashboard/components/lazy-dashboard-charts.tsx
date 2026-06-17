"use client";

import dynamic from "next/dynamic";

import { Skeleton } from "@/components/ui";
import { cn } from "@/utils/cn";

function ChartSkeleton({ className }: { className?: string }) {
  return (
    <Skeleton
      variant="rectangular"
      height={280}
      className={cn("w-full", className)}
      aria-label="Carregando gráfico"
    />
  );
}

function ExecutiveChartsLoadingFallback() {
  return (
    <section
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Carregando dashboard executivo"
    >
      <div className="flex flex-col gap-2">
        <Skeleton variant="text" width={180} height={16} />
        <Skeleton variant="text" width={280} height={28} />
        <Skeleton variant="text" width="100%" height={16} className="max-w-3xl" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <ChartSkeleton key={`kpi-${index}`} className="h-[120px]" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartSkeleton className="lg:col-span-2" />
        <ChartSkeleton />
        <ChartSkeleton />
        <ChartSkeleton className="lg:col-span-2" />
      </div>
    </section>
  );
}

function OperationalChartsLoadingFallback() {
  return (
    <section
      className="flex flex-col gap-3"
      aria-busy="true"
      aria-label="Carregando gráficos operacionais"
    >
      <Skeleton variant="text" width={120} height={16} />
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <ChartSkeleton />
        <ChartSkeleton />
        <ChartSkeleton className="lg:col-span-2 xl:col-span-1" />
      </div>
    </section>
  );
}

export const LazyExecutiveDashboardSection = dynamic(
  () =>
    import("@/features/dashboard/components/executive/ExecutiveDashboardSection").then(
      (module) => module.ExecutiveDashboardSection,
    ),
  { loading: () => <ExecutiveChartsLoadingFallback /> },
);

export const LazyDashboardChartsGrid = dynamic(
  () =>
    import("@/features/dashboard/components/charts/DashboardChartsGrid").then(
      (module) => module.DashboardChartsGrid,
    ),
  { loading: () => <OperationalChartsLoadingFallback /> },
);
