"use client";

import { Alert, Button, EmptyState } from "@/components/ui";
import { DashboardHeader } from "@/features/dashboard/components/DashboardHeader";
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
        <Alert variant="error" title="Dashboard indisponível">
          <div className="flex flex-col gap-3">
            <p>
              {error?.message ??
                "Não foi possível carregar os dados do dashboard. Verifique sua conexão e tente novamente."}
            </p>
            <div>
              <Button variant="outline" size="sm" onClick={() => void refetch()}>
                Tentar novamente
              </Button>
            </div>
          </div>
        </Alert>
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
          <MetricCardGrid
            metrics={metrics}
            isLoading={isLoading}
            isFetching={isFetching && !isLoading}
          />

          <section className="grid gap-6 xl:grid-cols-2">
            <StockAlertCard alerts={data?.stockAlerts} isLoading={isLoading} />
            <RecentActivityCard activities={data?.recentActivities} isLoading={isLoading} />
          </section>
        </>
      )}
    </div>
  );
}
