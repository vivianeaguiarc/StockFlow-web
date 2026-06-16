import {
  Alert,
  Badge,
  Card,
  CardContent,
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
    <Card className={cn("h-full", className)}>
      <CardHeader>
        <CardTitle>Atividades recentes</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex flex-col gap-2">
                <Skeleton variant="text" width="30%" />
                <Skeleton variant="text" />
                <Skeleton variant="text" width="50%" />
              </div>
            ))}
          </div>
        ) : hasError ? (
          <Alert variant="error" title="Erro ao carregar">
            {errorMessage}
          </Alert>
        ) : activities.length === 0 ? (
          <EmptyState
            className="py-8"
            title="Nenhuma atividade recente"
            description="As movimentações de estoque aparecerão aqui quando forem registradas."
          />
        ) : (
          <ul className="flex flex-col gap-4">
            {activities.map((activity) => {
              const config = activityTypeConfig[activity.type];

              return (
                <li
                  key={activity.id}
                  className="flex flex-col gap-2 border-b border-border pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={config.variant}>{config.label}</Badge>
                    <time className="text-xs text-muted-foreground" dateTime={activity.occurredAt}>
                      {formatActivityDate(activity.occurredAt)}
                    </time>
                  </div>
                  <p className="text-sm text-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground">
                    Quantidade: {activity.quantity.toLocaleString("pt-BR")} un.
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
