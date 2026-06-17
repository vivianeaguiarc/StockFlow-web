import { Card, Skeleton } from "@/components/ui";
import {
  ExecutiveIndicatorBadge,
  getExecutiveAccentClass,
} from "@/features/dashboard/components/executive/ExecutiveIndicatorBadge";
import type { ExecutiveKpi } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

function formatKpiValue(kpi: ExecutiveKpi): string {
  if (kpi.format === "currency") {
    return kpi.value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });
  }

  if (kpi.format === "percent") {
    return `${kpi.value.toLocaleString("pt-BR")}%`;
  }

  return kpi.value.toLocaleString("pt-BR");
}

export type ExecutiveKpiCardProps = {
  kpi?: ExecutiveKpi;
  isLoading?: boolean;
};

export function ExecutiveKpiCard({ kpi, isLoading = false }: ExecutiveKpiCardProps) {
  if (isLoading) {
    return (
      <Card padding="md" className="h-full">
        <div className="flex flex-col gap-3">
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" height={32} width="55%" />
          <Skeleton variant="text" width="70%" />
        </div>
      </Card>
    );
  }

  if (!kpi) return null;

  return (
    <Card
      padding="md"
      className={cn(
        "h-full border-t-4 transition-shadow hover:shadow-md",
        getExecutiveAccentClass(kpi.level),
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
          <ExecutiveIndicatorBadge level={kpi.level} />
        </div>
        <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {formatKpiValue(kpi)}
        </p>
        {kpi.helperText ? (
          <p className="text-xs leading-relaxed text-muted-foreground">{kpi.helperText}</p>
        ) : null}
      </div>
    </Card>
  );
}

export function ExecutiveKpiGrid({
  kpis,
  isLoading = false,
  isFetching = false,
}: {
  kpis?: ExecutiveKpi[];
  isLoading?: boolean;
  isFetching?: boolean;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {isLoading
        ? Array.from({ length: 7 }).map((_, index) => <ExecutiveKpiCard key={index} isLoading />)
        : kpis?.map((kpi) => <ExecutiveKpiCard key={kpi.id} kpi={kpi} />)}
      {isFetching && !isLoading ? (
        <p className="col-span-full text-xs text-muted-foreground">Atualizando indicadores…</p>
      ) : null}
    </div>
  );
}
