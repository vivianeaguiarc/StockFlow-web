import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
} from "@/components/ui";
import { cn } from "@/utils/cn";

export type ChartCardProps = {
  title: string;
  description: string;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
  children: ReactNode;
};

export function ChartCard({
  title,
  description,
  isLoading = false,
  isEmpty = false,
  emptyTitle = "Sem dados para exibir",
  emptyDescription = "Os dados aparecerão aqui quando houver informações suficientes.",
  className,
  children,
}: ChartCardProps) {
  return (
    <Card elevated className={cn("h-full min-w-0", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="min-w-0">
        {isLoading ? (
          <Skeleton
            variant="rectangular"
            height={280}
            className="w-full"
            aria-label="Carregando gráfico"
          />
        ) : isEmpty ? (
          <EmptyState compact className="py-10" title={emptyTitle} description={emptyDescription} />
        ) : (
          <div className="h-[220px] min-w-0 w-full overflow-hidden sm:h-[280px]">{children}</div>
        )}
      </CardContent>
    </Card>
  );
}

export const CHART_COLORS = {
  primary: "#2563eb",
  success: "#16a34a",
  destructive: "#dc2626",
  warning: "#d97706",
  info: "#0891b2",
  muted: "#94a3b8",
  palette: ["#2563eb", "#16a34a", "#0891b2", "#d97706", "#7c3aed", "#db2777"],
} as const;
