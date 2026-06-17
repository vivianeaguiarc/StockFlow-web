"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { CHART_COLORS, ChartCard } from "@/features/dashboard/components/charts/chart-shared";
import type { TopProductChartPoint } from "@/features/dashboard/types/dashboard";

export type TopProductsChartProps = {
  data?: TopProductChartPoint[];
  isLoading?: boolean;
  className?: string;
};

function truncateLabel(value: string, maxLength = 18): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1)}…`;
}

export function TopProductsChart({
  data = [],
  isLoading = false,
  className,
}: TopProductsChartProps) {
  const isEmpty = data.length === 0;

  return (
    <ChartCard
      className={className}
      title="Produtos mais movimentados"
      description="Ranking por quantidade de registros de movimentação."
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyTitle="Sem movimentações registradas"
      emptyDescription="Registre entradas e saídas para identificar os produtos mais ativos."
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart layout="vertical" data={data} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--sf-border)" horizontal={false} />
          <XAxis
            type="number"
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }}
          />
          <YAxis
            type="category"
            dataKey="productName"
            width={120}
            tick={{ fontSize: 11, fill: "var(--sf-muted-foreground)" }}
            tickFormatter={(value: string) => truncateLabel(value)}
          />
          <Tooltip
            formatter={(value, name) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              return [
                numeric.toLocaleString("pt-BR"),
                name === "movementCount" ? "Movimentações" : "Unidades",
              ];
            }}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "var(--sf-border)",
              backgroundColor: "var(--sf-surface)",
            }}
          />
          <Bar dataKey="movementCount" fill={CHART_COLORS.primary} radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
