import { Badge, Card, Skeleton } from "@/components/ui";
import type { DashboardMetric, MetricTrend } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

export type MetricCardProps = {
  metric?: DashboardMetric;
  isLoading?: boolean;
};

const trendBadgeVariant: Record<MetricTrend, "success" | "warning" | "danger" | "secondary"> = {
  positive: "success",
  negative: "danger",
  warning: "warning",
  neutral: "secondary",
};

const trendAccent: Record<MetricTrend, string> = {
  positive: "border-t-success",
  negative: "border-t-destructive",
  warning: "border-t-warning",
  neutral: "border-t-primary/40",
};

const metricIcons: Record<string, string> = {
  "total-products": "📦",
  "low-stock": "⚠️",
  "total-categories": "🏷️",
  "recent-movements": "↔️",
  "estimated-stock-value": "💰",
};

function formatMetricValue(metric: DashboardMetric): string {
  if (metric.format === "currency") {
    return metric.value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 2,
    });
  }

  return metric.value.toLocaleString("pt-BR");
}

export function MetricCard({ metric, isLoading = false }: MetricCardProps) {
  if (isLoading) {
    return (
      <Card padding="md" className="h-full">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="text" width="35%" />
          </div>
          <Skeleton variant="text" height={36} width="45%" />
          <Skeleton variant="text" width="70%" />
        </div>
      </Card>
    );
  }

  if (!metric) return null;

  const trend = metric.trend ?? "neutral";

  return (
    <Card
      padding="md"
      className={cn("h-full border-t-4 transition-shadow hover:shadow-md", trendAccent[trend])}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-muted/80 text-lg ring-1 ring-border/60">
            <span aria-hidden="true">{metricIcons[metric.id] ?? "📊"}</span>
          </div>
          {metric.helperText && metric.trend ? (
            <Badge variant={trendBadgeVariant[trend]} size="sm" dot>
              {metric.trend === "positive"
                ? "Em alta"
                : metric.trend === "negative"
                  ? "Em queda"
                  : metric.trend === "warning"
                    ? "Atenção"
                    : "Estável"}
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
          <p className="text-3xl font-semibold tracking-tight text-foreground">
            {formatMetricValue(metric)}
          </p>
        </div>

        {metric.helperText ? (
          <p className="text-xs leading-relaxed text-muted-foreground">{metric.helperText}</p>
        ) : null}
      </div>
    </Card>
  );
}

export function MetricCardGrid({
  metrics,
  isLoading = false,
  isFetching = false,
  className,
}: {
  metrics?: DashboardMetric[];
  isLoading?: boolean;
  isFetching?: boolean;
  className?: string;
}) {
  const skeletonCount = 5;

  return (
    <section className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Indicadores
        </h2>
        {isFetching ? <span className="text-xs text-muted-foreground">Atualizando…</span> : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {isLoading
          ? Array.from({ length: skeletonCount }).map((_, index) => (
              <MetricCard key={index} isLoading />
            ))
          : metrics?.map((metric) => <MetricCard key={metric.id} metric={metric} />)}
      </div>
    </section>
  );
}
