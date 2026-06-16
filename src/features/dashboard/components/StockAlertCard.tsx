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
import type { StockAlert } from "@/features/dashboard/types/dashboard";
import { cn } from "@/utils/cn";

export type StockAlertCardProps = {
  alerts?: StockAlert[];
  isLoading?: boolean;
  hasError?: boolean;
  errorMessage?: string;
  className?: string;
};

const severityConfig = {
  critical: { label: "Crítico", variant: "danger" as const },
  warning: { label: "Atenção", variant: "warning" as const },
};

export function StockAlertCard({
  alerts = [],
  isLoading = false,
  hasError = false,
  errorMessage = "Não foi possível carregar os alertas de estoque.",
  className,
}: StockAlertCardProps) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader>
        <CardTitle>Alertas de estoque</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} variant="rectangular" height={72} />
            ))}
          </div>
        ) : hasError ? (
          <Alert variant="error" title="Erro ao carregar">
            {errorMessage}
          </Alert>
        ) : alerts.length === 0 ? (
          <EmptyState
            className="py-8"
            title="Nenhum alerta no momento"
            description="Produtos com estoque abaixo do mínimo serão exibidos aqui."
          />
        ) : (
          <ul className="flex flex-col gap-3">
            {alerts.map((alert) => {
              const config = severityConfig[alert.severity];

              return (
                <li key={alert.id} className="rounded-lg border border-border bg-muted/30 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground">{alert.productName}</p>
                      <p className="mt-1 text-xs text-muted-foreground">SKU: {alert.sku}</p>
                    </div>
                    <Badge variant={config.variant}>{config.label}</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Atual:{" "}
                      <strong className="text-foreground">
                        {alert.currentStock.toLocaleString("pt-BR")}
                      </strong>
                    </span>
                    <span className="text-muted-foreground">
                      Mínimo:{" "}
                      <strong className="text-foreground">
                        {alert.minimumStock.toLocaleString("pt-BR")}
                      </strong>
                    </span>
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
