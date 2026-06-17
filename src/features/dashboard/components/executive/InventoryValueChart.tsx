"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CHART_COLORS, ChartCard } from "@/features/dashboard/components/charts/chart-shared";
import type { InventoryValueChartPoint } from "@/features/dashboard/types/dashboard";

export type InventoryValueChartProps = {
  data?: InventoryValueChartPoint[];
  isLoading?: boolean;
  className?: string;
};

function truncateLabel(value: string, maxLength = 14): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1)}…`;
}

export function InventoryValueChart({
  data = [],
  isLoading = false,
  className,
}: InventoryValueChartProps) {
  const isEmpty = !data.some((point) => point.value > 0);

  return (
    <ChartCard
      className={className}
      title="Valor financeiro por categoria"
      description="Distribuição do valor de estoque (preço × quantidade) por categoria."
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyTitle="Sem valor de estoque calculável"
      emptyDescription="Cadastre preços nos produtos para visualizar o valor por categoria."
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 24 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--sf-border)" vertical={false} />
          <XAxis
            dataKey="category"
            tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }}
            tickFormatter={(value: string) => truncateLabel(value)}
            interval={0}
            angle={-20}
            textAnchor="end"
            height={56}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }}
            width={72}
            tickFormatter={(value: number) =>
              value.toLocaleString("pt-BR", { notation: "compact", maximumFractionDigits: 1 })
            }
          />
          <Tooltip
            formatter={(value) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              return [
                numeric.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
                "Valor em estoque",
              ];
            }}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "var(--sf-border)",
              backgroundColor: "var(--sf-surface)",
            }}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={entry.category}
                fill={CHART_COLORS.palette[index % CHART_COLORS.palette.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
