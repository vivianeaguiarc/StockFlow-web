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

export function MetricCard({ metric, isLoading = false }: MetricCardProps) {
  if (isLoading) {
    return (
      <Card padding="md" className="h-full">
        <div className="flex flex-col gap-3">
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" height={32} width="40%" />
          <Skeleton variant="text" width="75%" />
        </div>
      </Card>
    );
  }

  if (!metric) return null;

  return (
    <Card padding="md" className="h-full">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
        <p className="text-3xl font-semibold tracking-tight text-foreground">
          {metric.value.toLocaleString("pt-BR")}
        </p>
        {metric.helperText ? (
          <div className="flex items-center gap-2">
            {metric.trend ? (
              <Badge variant={trendBadgeVariant[metric.trend]} size="sm">
                {metric.trend === "positive"
                  ? "↑"
                  : metric.trend === "negative"
                    ? "↓"
                    : metric.trend === "warning"
                      ? "!"
                      : "•"}
              </Badge>
            ) : null}
            <span className="text-xs text-muted-foreground">{metric.helperText}</span>
          </div>
        ) : null}
      </div>
    </Card>
  );
}

export function MetricCardGrid({
  metrics,
  isLoading = false,
  className,
}: {
  metrics?: DashboardMetric[];
  isLoading?: boolean;
  className?: string;
}) {
  const placeholders = Array.from({ length: 4 });

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-4", className)}>
      {isLoading
        ? placeholders.map((_, index) => <MetricCard key={index} isLoading />)
        : metrics?.map((metric) => <MetricCard key={metric.id} metric={metric} />)}
    </div>
  );
}
