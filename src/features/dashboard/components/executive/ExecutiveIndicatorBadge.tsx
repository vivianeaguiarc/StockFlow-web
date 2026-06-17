import { Badge } from "@/components/ui";
import type { ExecutiveIndicatorLevel } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

const levelConfig: Record<
  ExecutiveIndicatorLevel,
  { label: string; variant: "success" | "warning" | "danger"; accent: string }
> = {
  positive: {
    label: "Positivo",
    variant: "success",
    accent: "border-t-success",
  },
  attention: {
    label: "Atenção",
    variant: "warning",
    accent: "border-t-warning",
  },
  critical: {
    label: "Crítico",
    variant: "danger",
    accent: "border-t-destructive",
  },
};

export type ExecutiveIndicatorBadgeProps = {
  level: ExecutiveIndicatorLevel;
  className?: string;
};

export function ExecutiveIndicatorBadge({ level, className }: ExecutiveIndicatorBadgeProps) {
  const config = levelConfig[level];

  return (
    <Badge variant={config.variant} size="sm" dot className={className}>
      {config.label}
    </Badge>
  );
}

export function getExecutiveAccentClass(level: ExecutiveIndicatorLevel): string {
  return levelConfig[level].accent;
}

export function ExecutiveIndicatorLegend({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {(Object.keys(levelConfig) as ExecutiveIndicatorLevel[]).map((level) => (
        <ExecutiveIndicatorBadge key={level} level={level} />
      ))}
    </div>
  );
}
