"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CHART_COLORS, ChartCard } from "@/features/dashboard/components/charts/chart-shared";
import type { LowStockChartPoint } from "@/features/dashboard/types/dashboard";
import { hasLowStockChartData } from "@/features/dashboard/utils/dashboard-chart-mappers";

export type LowStockChartProps = {
  data?: LowStockChartPoint[];
  isLoading?: boolean;
  className?: string;
};

function truncateProductName(value: string, maxLength = 22): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1)}…`;
}

export function LowStockChart({ data = [], isLoading = false, className }: LowStockChartProps) {
  const isEmpty = !hasLowStockChartData(data);

  return (
    <ChartCard
      className={className}
      title="Produtos com baixo estoque"
      description="Comparativo entre estoque atual e nível mínimo configurado."
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyTitle="Nenhum produto abaixo do mínimo"
      emptyDescription="Produtos com estoque crítico serão destacados neste gráfico."
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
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
            tickFormatter={(value: string) => truncateProductName(value)}
          />
          <Tooltip
            formatter={(value, name) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              return [
                numeric.toLocaleString("pt-BR"),
                name === "currentStock" ? "Estoque atual" : "Estoque mínimo",
              ];
            }}
            labelFormatter={(label) => String(label)}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "var(--sf-border)",
              backgroundColor: "var(--sf-surface)",
            }}
          />
          <Legend formatter={(value) => (value === "currentStock" ? "Atual" : "Mínimo")} />
          <Bar
            dataKey="minimumStock"
            name="minimumStock"
            fill={CHART_COLORS.muted}
            radius={[0, 4, 4, 0]}
          />
          <Bar dataKey="currentStock" name="currentStock" radius={[0, 6, 6, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.id}
                fill={
                  entry.severity === "critical" ? CHART_COLORS.destructive : CHART_COLORS.warning
                }
              />
            ))}
          </Bar>
          <ReferenceLine x={0} stroke="var(--sf-border)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
