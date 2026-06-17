"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CHART_COLORS, ChartCard } from "@/features/dashboard/components/charts/chart-shared";
import type { MovementTrendChartPoint } from "@/features/dashboard/types/dashboard";

export type MovementTrendChartProps = {
  data?: MovementTrendChartPoint[];
  isLoading?: boolean;
  className?: string;
};

export function MovementTrendChart({
  data = [],
  isLoading = false,
  className,
}: MovementTrendChartProps) {
  const isEmpty = !data.some((point) => point.entries > 0 || point.exits > 0);

  return (
    <ChartCard
      className={className}
      title="Tendência: entradas vs saídas"
      description="Comparativo de unidades movimentadas por período."
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyTitle="Sem tendência disponível"
      emptyDescription="Registre movimentações para acompanhar entradas e saídas ao longo do tempo."
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--sf-border)" vertical={false} />
          <XAxis dataKey="period" tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }} />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }}
            width={40}
          />
          <Tooltip
            formatter={(value) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              return [numeric.toLocaleString("pt-BR"), "Unidades"];
            }}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "var(--sf-border)",
              backgroundColor: "var(--sf-surface)",
            }}
          />
          <Legend />
          <Bar
            dataKey="entries"
            name="Entradas"
            fill={CHART_COLORS.success}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="exits"
            name="Saídas"
            fill={CHART_COLORS.destructive}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
