"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CHART_COLORS, ChartCard } from "@/features/dashboard/components/charts/chart-shared";
import type { MovementFlowChartPoint } from "@/features/dashboard/types/dashboard";
import { hasMovementChartData } from "@/features/dashboard/utils/dashboard-chart-mappers";

export type StockMovementChartProps = {
  data?: MovementFlowChartPoint[];
  isLoading?: boolean;
  className?: string;
};

const MOVEMENT_COLORS: Record<MovementFlowChartPoint["type"], string> = {
  ENTRY: CHART_COLORS.success,
  EXIT: CHART_COLORS.destructive,
  ADJUSTMENT: CHART_COLORS.warning,
};

export function StockMovementChart({
  data = [],
  isLoading = false,
  className,
}: StockMovementChartProps) {
  const isEmpty = !hasMovementChartData(data);

  return (
    <ChartCard
      className={className}
      title="Movimentações de estoque"
      description="Volume de entradas, saídas e ajustes registrados."
      isLoading={isLoading}
      isEmpty={isEmpty}
      emptyTitle="Nenhuma movimentação registrada"
      emptyDescription="Registre movimentações de estoque para acompanhar entradas e saídas."
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--sf-border)" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }} />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "var(--sf-muted-foreground)" }}
            width={40}
          />
          <Tooltip
            formatter={(value, name) => {
              const numeric = typeof value === "number" ? value : Number(value ?? 0);
              if (name === "totalQuantity") {
                return [numeric.toLocaleString("pt-BR"), "Unidades movimentadas"];
              }
              return [numeric.toLocaleString("pt-BR"), "Registros"];
            }}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "var(--sf-border)",
              backgroundColor: "var(--sf-surface)",
            }}
          />
          <Legend formatter={(value) => (value === "totalQuantity" ? "Unidades" : "Registros")} />
          <Bar dataKey="totalQuantity" name="totalQuantity" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.type} fill={MOVEMENT_COLORS[entry.type]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
