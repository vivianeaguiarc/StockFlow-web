import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@/components/ui";
import { ExecutiveIndicatorBadge } from "@/features/dashboard/components/executive/ExecutiveIndicatorBadge";
import type { ExecutiveInsight } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

export type ExecutiveSummaryProps = {
  insights?: ExecutiveInsight[];
  isLoading?: boolean;
  className?: string;
};

export function ExecutiveSummary({
  insights = [],
  isLoading = false,
  className,
}: ExecutiveSummaryProps) {
  return (
    <Card elevated className={cn(className)}>
      <CardHeader>
        <CardTitle>Executive Summary</CardTitle>
        <CardDescription>
          Insights automáticos para apoiar decisões gerenciais com base nos dados atuais.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} variant="text" height={20} />
            ))}
          </div>
        ) : insights.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhum insight disponível ainda. Cadastre produtos e movimentações para gerar análises.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {insights.map((insight) => (
              <li
                key={insight.id}
                className="flex flex-col gap-2 rounded-lg border border-border/70 bg-muted/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-sm leading-relaxed text-foreground">{insight.message}</p>
                <ExecutiveIndicatorBadge level={insight.level} className="shrink-0" />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
