"use client";

import { Button, EmptyState } from "@/components/ui";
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

      {isError && state.status === "error" ? (
        <EmptyState
          title="Dashboard indisponível"
          description={`${state.message} Verifique sua conexão e tente novamente.`}
          action={
            <Button variant="outline" onClick={retry}>
              Tentar novamente
            </Button>
          }
        />
      ) : (
        <>
          <MetricCardGrid metrics={displayData?.metrics} isLoading={isLoading} />

          <section className="grid gap-6 xl:grid-cols-2">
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
          </section>
        </>
      )}
    </div>
  );
}
