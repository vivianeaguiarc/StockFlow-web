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
    <Card elevated className={cn("h-full", className)}>
      <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
        <div className="flex flex-col gap-1.5">
          <CardTitle>Alertas de estoque</CardTitle>
          <CardDescription>Produtos abaixo do nível mínimo configurado.</CardDescription>
        </div>
        {!isLoading && !hasError ? (
          <Badge variant={alerts.length > 0 ? "warning" : "secondary"} dot>
            {alerts.length}
          </Badge>
        ) : null}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} variant="rectangular" height={80} />
            ))}
          </div>
        ) : hasError ? (
          <Alert variant="error" title="Erro ao carregar">
            {errorMessage}
          </Alert>
        ) : alerts.length === 0 ? (
          <EmptyState
            compact
            className="py-8"
            icon={<span className="text-xl">✓</span>}
            title="Nenhum alerta no momento"
            description="Produtos com estoque abaixo do mínimo serão exibidos aqui."
          />
        ) : (
          <ul className="flex flex-col gap-3">
            {alerts.map((alert) => {
              const config = severityConfig[alert.severity];
              const stockRatio =
                alert.minimumStock > 0 ? alert.currentStock / alert.minimumStock : 0;

              return (
                <li
                  key={alert.id}
                  className="rounded-xl border border-border/70 bg-muted/20 p-4 transition-colors hover:bg-muted/35"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground">{alert.productName}</p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{alert.sku}</p>
                    </div>
                    <Badge variant={config.variant} dot>
                      {config.label}
                    </Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg bg-surface px-3 py-2 ring-1 ring-border/60">
                      <p className="text-xs text-muted-foreground">Atual</p>
                      <p className="mt-0.5 font-semibold text-foreground">
                        {alert.currentStock.toLocaleString("pt-BR")}
                      </p>
                    </div>
                    <div className="rounded-lg bg-surface px-3 py-2 ring-1 ring-border/60">
                      <p className="text-xs text-muted-foreground">Mínimo</p>
                      <p className="mt-0.5 font-semibold text-foreground">
                        {alert.minimumStock.toLocaleString("pt-BR")}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        stockRatio <= 0.25 ? "bg-destructive" : "bg-warning",
                      )}
                      style={{ width: `${Math.min(stockRatio * 100, 100)}%` }}
                      aria-hidden="true"
                    />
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
