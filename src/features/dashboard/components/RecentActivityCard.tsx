import {
  Alert,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
} from "@/components/ui";
import type { RecentActivity } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

export type RecentActivityCardProps = {
  activities?: RecentActivity[];
  isLoading?: boolean;
  hasError?: boolean;
  errorMessage?: string;
  className?: string;
};

const activityTypeConfig = {
  inbound: { label: "Entrada", variant: "success" as const },
  outbound: { label: "Saída", variant: "info" as const },
  adjustment: { label: "Ajuste", variant: "warning" as const },
};

function formatActivityDate(isoDate: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

export function RecentActivityCard({
  activities = [],
  isLoading = false,
  hasError = false,
  errorMessage = "Não foi possível carregar as atividades recentes.",
  className,
}: RecentActivityCardProps) {
  return (
    <Card elevated className={cn("h-full", className)}>
      <CardHeader>
        <CardTitle>Atividades recentes</CardTitle>
        <CardDescription>Últimas movimentações registradas no estoque.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex gap-3">
                <Skeleton variant="circular" width={10} height={10} className="mt-1.5" />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton variant="text" width="30%" />
                  <Skeleton variant="text" />
                  <Skeleton variant="text" width="50%" />
                </div>
              </div>
            ))}
          </div>
        ) : hasError ? (
          <Alert variant="error" title="Erro ao carregar">
            {errorMessage}
          </Alert>
        ) : activities.length === 0 ? (
          <EmptyState
            compact
            className="py-8"
            icon={<span className="text-xl">📋</span>}
            title="Nenhuma atividade recente"
            description="As movimentações de estoque aparecerão aqui quando forem registradas."
          />
        ) : (
          <ul className="flex flex-col">
            {activities.map((activity, index) => {
              const config = activityTypeConfig[activity.type];

              return (
                <li key={activity.id} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < activities.length - 1 ? (
                    <span
                      className="absolute left-[4px] top-3 h-[calc(100%-4px)] w-px bg-border"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span
                    className="relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full bg-primary ring-4 ring-primary/15"
                    aria-hidden="true"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant={config.variant} dot size="sm">
                        {config.label}
                      </Badge>
                      <time
                        className="text-xs text-muted-foreground"
                        dateTime={activity.occurredAt}
                      >
                        {formatActivityDate(activity.occurredAt)}
                      </time>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground">
                      {activity.description}
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">
                      {activity.quantity.toLocaleString("pt-BR")} unidades
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
