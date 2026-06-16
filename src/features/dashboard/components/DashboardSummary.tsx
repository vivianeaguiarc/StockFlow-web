"use client";

import { Alert, Button, EmptyState } from "@/components/ui";
import { DashboardHeader } from "@/features/dashboard/components/DashboardHeader";
import { MetricCardGrid } from "@/features/dashboard/components/MetricCard";
import { RecentActivityCard } from "@/features/dashboard/components/RecentActivityCard";
import { StockAlertCard } from "@/features/dashboard/components/StockAlertCard";
import { useDashboard } from "@/features/dashboard/hooks/use-dashboard";
import { dashboardEmptyMockData } from "@/features/dashboard/mocks/dashboard-mock";

export function DashboardSummary() {
  const { state, retry } = useDashboard();

  const isLoading = state.status === "loading";
  const isError = state.status === "error";
  const isEmpty = state.status === "empty";
  const data = state.status === "success" ? state.data : undefined;

  const displayData = isEmpty ? dashboardEmptyMockData : data;

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeader />

      {isError ? (
        <Alert variant="error" title="Falha ao carregar o dashboard">
          {state.message}
        </Alert>
      ) : null}

      {isError ? (
        <EmptyState
          title="Dashboard indisponível"
          description="Não conseguimos carregar as informações agora. Verifique sua conexão e tente novamente."
          action={
            <Button variant="outline" onClick={retry}>
              Tentar novamente
            </Button>
          }
        />
      ) : (
        <>
          <MetricCardGrid metrics={displayData?.metrics} isLoading={isLoading} />

          <div className="grid gap-6 lg:grid-cols-2">
            <StockAlertCard
              alerts={displayData?.stockAlerts}
              isLoading={isLoading}
              hasError={isError}
            />
            <RecentActivityCard
              activities={displayData?.recentActivities}
              isLoading={isLoading}
              hasError={isError}
            />
          </div>
        </>
      )}
    </div>
  );
}
