import type { ReactNode } from "react";

import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import {
  formatMovementDate,
  movementTypeBadgeVariant,
  movementTypeLabels,
} from "@/features/inventory/utils/stock-movement-list";
import type { NormalizedApiError } from "@/services/api";
import { cn } from "@/utils/cn";

export type StockMovementTableProps = {
  movements?: StockMovement[];
  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
  error?: NormalizedApiError | null;
  hasActiveFilters?: boolean;
  onRetry?: () => void;
  onResetFilters?: () => void;
  className?: string;
};

const TABLE_COLUMNS = 6;
const SKELETON_ROWS = 6;

function MovementEmptyIcon() {
  return (
    <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16v10H4V7zm3 3h4M7 14h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StockMovementTableSkeleton() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Data</TableHead>
          <TableHead>Produto</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead className="text-right">Quantidade</TableHead>
          <TableHead>Motivo</TableHead>
          <TableHead className="text-right">Saldo</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: SKELETON_ROWS }).map((_, index) => (
          <TableRow key={index}>
            {Array.from({ length: TABLE_COLUMNS }).map((__, cellIndex) => (
              <TableCell key={cellIndex}>
                <Skeleton variant="text" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function formatQuantity(movement: StockMovement): string {
  if (movement.movementType === "ADJUSTMENT") {
    return movement.quantity.toLocaleString("pt-BR");
  }

  const prefix = movement.movementType === "ENTRY" ? "+" : "-";
  return `${prefix}${movement.quantity.toLocaleString("pt-BR")}`;
}

export function StockMovementTable({
  movements = [],
  isLoading = false,
  isFetching = false,
  isError = false,
  error,
  hasActiveFilters = false,
  onRetry,
  onResetFilters,
  className,
}: StockMovementTableProps) {
  const showInitialLoading = isLoading && movements.length === 0;

  if (showInitialLoading) {
    return (
      <div className={cn("flex flex-col gap-4", className)} aria-busy="true" aria-live="polite">
        <StockMovementTableSkeleton />
      </div>
    );
  }

  if (isError && movements.length === 0) {
    return (
      <div className={cn("flex flex-col gap-4", className)}>
        <Alert variant="error" title="Erro ao carregar movimentações">
          {error?.message ?? "Não foi possível carregar o histórico. Tente novamente."}
        </Alert>
        {onRetry ? (
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={onRetry}>
              Tentar novamente
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  if (movements.length === 0) {
    return (
      <EmptyState
        className={cn("py-14", className)}
        icon={<MovementEmptyIcon />}
        title={
          hasActiveFilters ? "Nenhuma movimentação encontrada" : "Nenhuma movimentação registrada"
        }
        description={
          hasActiveFilters
            ? "Nenhum resultado corresponde aos filtros aplicados. Ajuste a busca ou limpe os filtros."
            : "Registre entradas, saídas e ajustes para acompanhar o histórico de estoque."
        }
        action={
          hasActiveFilters && onResetFilters ? (
            <Button type="button" variant="outline" size="sm" onClick={onResetFilters}>
              Limpar filtros
            </Button>
          ) : undefined
        }
      />
    );
  }

  return (
    <div
      className={cn("relative flex flex-col gap-4", className)}
      aria-busy={isFetching || undefined}
    >
      {isFetching ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-background/60 backdrop-blur-[1px]">
          <Spinner size="md" label="Atualizando histórico" />
        </div>
      ) : null}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Data</TableHead>
            <TableHead>Produto</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead className="text-right">Quantidade</TableHead>
            <TableHead>Motivo</TableHead>
            <TableHead className="text-right">Saldo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movements.map((movement) => (
            <TableRow key={movement.id}>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {formatMovementDate(movement.createdAt)}
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium text-foreground">
                    {movement.productName ?? "Produto"}
                  </span>
                  {movement.productSku ? (
                    <code className="font-mono text-xs text-muted-foreground">
                      {movement.productSku}
                    </code>
                  ) : null}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={movementTypeBadgeVariant[movement.movementType]} dot>
                  {movementTypeLabels[movement.movementType]}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-medium tabular-nums">
                {formatQuantity(movement)}
              </TableCell>
              <TableCell className="max-w-xs truncate text-muted-foreground">
                {movement.reason?.trim() || "—"}
              </TableCell>
              <TableCell className="text-right tabular-nums text-muted-foreground">
                {movement.newQuantity !== undefined
                  ? movement.newQuantity.toLocaleString("pt-BR")
                  : "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function StockMovementTableCard({
  movements,
  isLoading,
  isFetching,
  isError,
  error,
  hasActiveFilters,
  onRetry,
  onResetFilters,
  total,
  footer,
}: StockMovementTableProps & { total?: number; footer?: ReactNode }) {
  const resolvedTotal = total ?? movements?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="flex flex-col gap-1.5">
          <CardTitle>Histórico de movimentações</CardTitle>
          <CardDescription>
            {isLoading && !movements?.length
              ? "Carregando movimentações..."
              : isError && !movements?.length
                ? "Não foi possível obter os dados."
                : isFetching
                  ? "Atualizando resultados..."
                  : `${resolvedTotal} movimentação(ões) encontrada(s)`}
          </CardDescription>
        </div>
        {!isLoading && !isError ? (
          <Badge variant="outline" size="md">
            {resolvedTotal} itens
          </Badge>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <StockMovementTable
          movements={movements}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          error={error}
          hasActiveFilters={hasActiveFilters}
          onRetry={onRetry}
          onResetFilters={onResetFilters}
        />
        {footer}
      </CardContent>
    </Card>
  );
}
