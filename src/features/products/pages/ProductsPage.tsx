"use client";

import { ProductTableCard } from "@/features/products/components/ProductTable";
import { useProducts } from "@/features/products/hooks/use-products";

export function ProductsPage() {
  const { data, isLoading, isError, error, refetch } = useProducts();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Produtos
        </h1>
        <p className="text-sm text-muted-foreground">
          Consulte o catálogo de produtos cadastrados no StockFlow.
        </p>
      </header>

      <ProductTableCard
        products={data?.data}
        total={data?.total}
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={() => void refetch()}
      />
    </div>
  );
}
