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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";
import type { Product, ProductStatus } from "@/features/products/types/product";
import type { NormalizedApiError } from "@/services/api";
import { cn } from "@/utils/cn";

export type ProductTableProps = {
  products?: Product[];
  isLoading?: boolean;
  isError?: boolean;
  error?: NormalizedApiError | null;
  onRetry?: () => void;
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  className?: string;
};

const statusConfig: Record<
  ProductStatus,
  { label: string; variant: "success" | "secondary" | "warning" | "danger" }
> = {
  active: { label: "Ativo", variant: "success" },
  inactive: { label: "Inativo", variant: "secondary" },
  low_stock: { label: "Estoque baixo", variant: "warning" },
  out_of_stock: { label: "Sem estoque", variant: "danger" },
};

const TABLE_COLUMNS = 6;
const SKELETON_ROWS = 6;

function ProductEmptyIcon() {
  return (
    <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 8l-9-5-9 5v8l9 5 9-5V8zm-9 10L6 14.5V9.5l6 3.3 6-3.3v5l-6 3.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductTableSkeleton() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nome</TableHead>
          <TableHead>SKU</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead className="text-right">Quantidade</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Ações</TableHead>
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

export function ProductTable({
  products = [],
  isLoading = false,
  isError = false,
  error,
  onRetry,
  onEdit,
  onDelete,
  className,
}: ProductTableProps) {
  if (isLoading) {
    return (
      <div className={cn("flex flex-col gap-4", className)} aria-busy="true" aria-live="polite">
        <ProductTableSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className={cn("flex flex-col gap-4", className)}>
        <Alert variant="error" title="Erro ao carregar produtos">
          {error?.message ?? "Não foi possível carregar a listagem de produtos."}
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

  if (products.length === 0) {
    return (
      <EmptyState
        className={cn("py-14", className)}
        icon={<ProductEmptyIcon />}
        title="Nenhum produto cadastrado"
        description="Quando produtos forem adicionados ao sistema, eles aparecerão nesta listagem com status e quantidade em estoque."
      />
    );
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead className="text-right">Quantidade</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            const status = statusConfig[product.status];

            return (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-foreground">{product.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <code className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
                    {product.sku}
                  </code>
                </TableCell>
                <TableCell className="text-muted-foreground">{product.category}</TableCell>
                <TableCell className="text-right font-medium tabular-nums">
                  {product.quantity.toLocaleString("pt-BR")}
                </TableCell>
                <TableCell>
                  <Badge variant={status.variant} dot>
                    {status.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    {onEdit ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(product)}
                        aria-label={`Editar ${product.name}`}
                      >
                        Editar
                      </Button>
                    ) : null}
                    {onDelete ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => onDelete(product)}
                        aria-label={`Excluir ${product.name}`}
                      >
                        Excluir
                      </Button>
                    ) : null}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

export function ProductTableCard({
  products,
  isLoading,
  isError,
  error,
  onRetry,
  onEdit,
  onDelete,
  total,
}: ProductTableProps & { total?: number }) {
  return (
    <Card elevated>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="flex flex-col gap-1.5">
          <CardTitle>Listagem de produtos</CardTitle>
          <CardDescription>
            {isLoading
              ? "Carregando produtos..."
              : isError
                ? "Não foi possível obter os dados."
                : `${total ?? products?.length ?? 0} produto(s) encontrado(s)`}
          </CardDescription>
        </div>
        {!isLoading && !isError ? (
          <Badge variant="outline" size="md">
            {total ?? products?.length ?? 0} itens
          </Badge>
        ) : null}
      </CardHeader>
      <CardContent>
        <ProductTable
          products={products}
          isLoading={isLoading}
          isError={isError}
          error={error}
          onRetry={onRetry}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </CardContent>
    </Card>
  );
}
