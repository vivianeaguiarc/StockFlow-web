"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CHART_COLORS, ChartCard } from "@/features/dashboard/components/charts/chart-shared";
import type { RiskChartPoint } from "@/features/dashboard/types/dashboard";

export type RiskChartProps = {
  data?: RiskChartPoint[];
  isLoading?: boolean;
  className?: string;
};

function truncateLabel(value: string, maxLength = 16): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1)}…`;
}

export function RiskChart({ data = [], isLoading = false, className }: RiskChartProps) {
  const isEmpty = data.length === 0;

  return (
    <ChartCard
      className={className}
      title="Risco operacional"
      description="Produtos com estoque atual abaixo do mínimo configurado."
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyTitle="Nenhum produto em risco"
      emptyDescription="Todos os produtos estão acima do estoque mínimo."
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 24 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--sf-border)" vertical={false} />
          <XAxis
            dataKey="productName"
            tick={{ fontSize: 11, fill: "var(--sf-muted-foreground)" }}
            tickFormatter={(value: string) => truncateLabel(value)}
            interval={0}
            angle={-20}
            textAnchor="end"
            height={56}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }}
            width={36}
          />
          <Tooltip
            formatter={(value, name) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              return [
                numeric.toLocaleString("pt-BR"),
                name === "currentStock" ? "Estoque atual" : "Estoque mínimo",
              ];
            }}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "var(--sf-border)",
              backgroundColor: "var(--sf-surface)",
            }}
          />
          <Legend
            formatter={(value) => (value === "currentStock" ? "Estoque atual" : "Estoque mínimo")}
          />
          <Bar
            dataKey="currentStock"
            name="Estoque atual"
            fill={CHART_COLORS.destructive}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="minimumStock"
            name="Estoque mínimo"
            fill={CHART_COLORS.warning}
            radius={[4, 4, 0, 0]}
          />
          <ReferenceLine y={0} stroke="var(--sf-border)" />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
