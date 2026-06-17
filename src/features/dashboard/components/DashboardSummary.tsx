"use client";

import { SafeErrorMessage } from "@/components/feedback/SafeErrorMessage";
import { Button, EmptyState } from "@/components/ui";
import { DashboardChartsGrid } from "@/features/dashboard/components/charts/DashboardChartsGrid";
import { DashboardHeader } from "@/features/dashboard/components/DashboardHeader";
import { ExecutiveDashboardSection } from "@/features/dashboard/components/executive/ExecutiveDashboardSection";
import { MetricCardGrid } from "@/features/dashboard/components/MetricCard";
import { RecentActivityCard } from "@/features/dashboard/components/RecentActivityCard";
import { StockAlertCard } from "@/features/dashboard/components/StockAlertCard";
import { useDashboardMetrics } from "@/features/dashboard/hooks/use-dashboard-metrics";
import {
  buildDashboardMetricCards,
  isDashboardEmpty,
} from "@/features/dashboard/utils/dashboard-mappers";

export function DashboardSummary() {
  const { data, isLoading, isError, error, refetch, isFetching } = useDashboardMetrics();

  const metrics = data ? buildDashboardMetricCards(data.metrics) : undefined;
  const isEmpty = data ? isDashboardEmpty(data.metrics) : false;

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeader />

      {isError ? (
        <div className="flex flex-col gap-3">
          <SafeErrorMessage
            error={error}
            title="Dashboard indisponível"
            fallbackMessage="Não foi possível carregar os dados do dashboard. Verifique sua conexão e tente novamente."
          />
          <div>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              Tentar novamente
            </Button>
          </div>
        </div>
      ) : isEmpty && !isLoading ? (
        <EmptyState
          title="Nenhum dado no dashboard ainda"
          description="Cadastre produtos, categorias ou registre movimentações de estoque para visualizar métricas e alertas aqui."
          action={
            <Button variant="outline" onClick={() => void refetch()}>
              Atualizar
            </Button>
          }
        />
      ) : (
        <>
          <ExecutiveDashboardSection
            executive={data?.executive}
            isLoading={isLoading}
            isFetching={isFetching && !isLoading}
          />

          <div className="flex flex-col gap-3 border-t border-border/70 pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Visão operacional
            </h2>
          </div>

          <MetricCardGrid
            metrics={metrics}
            isLoading={isLoading}
            isFetching={isFetching && !isLoading}
          />

          <DashboardChartsGrid charts={data?.charts} isLoading={isLoading} />

          <section className="grid gap-6 xl:grid-cols-2">
            <StockAlertCard alerts={data?.stockAlerts} isLoading={isLoading} />
            <RecentActivityCard activities={data?.recentActivities} isLoading={isLoading} />
          </section>
        </>
      )}
    </div>
  );
}
