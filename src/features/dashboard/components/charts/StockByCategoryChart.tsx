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
import type { CategoryStockChartPoint } from "@/features/dashboard/types/dashboard";
import { hasCategoryChartData } from "@/features/dashboard/utils/dashboard-chart-mappers";

export type StockByCategoryChartProps = {
  data?: CategoryStockChartPoint[];
  isLoading?: boolean;
  className?: string;
};

function truncateLabel(value: string, maxLength = 14): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1)}…`;
}

export function StockByCategoryChart({
  data = [],
  isLoading = false,
  className,
}: StockByCategoryChartProps) {
  const isEmpty = !hasCategoryChartData(data);

  return (
    <ChartCard
      className={className}
      title="Estoque por categoria"
      description="Quantidade de produtos cadastrados em cada categoria."
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyTitle="Nenhuma categoria com produtos"
      emptyDescription="Cadastre produtos vinculados a categorias para visualizar este gráfico."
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
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }}
            width={36}
          />
          <Tooltip
            formatter={(value, name) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              return [
                numeric.toLocaleString("pt-BR"),
                name === "productCount" ? "Produtos" : "Unidades em estoque",
              ];
            }}
            labelFormatter={(label) => `Categoria: ${label}`}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "var(--sf-border)",
              backgroundColor: "var(--sf-surface)",
            }}
          />
          <Bar dataKey="productCount" name="productCount" radius={[6, 6, 0, 0]}>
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
