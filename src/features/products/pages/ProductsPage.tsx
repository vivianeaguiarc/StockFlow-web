"use client";

import { useState } from "react";

import { Button, Input } from "@/components/ui";
import { CreateProductDialog } from "@/features/products/components/CreateProductDialog";
import { DeleteProductDialog } from "@/features/products/components/DeleteProductDialog";
import { EditProductDialog } from "@/features/products/components/EditProductDialog";
import { ProductTableCard } from "@/features/products/components/ProductTable";
import { useProducts } from "@/features/products/hooks/use-products";
import type { Product } from "@/features/products/types/product";

function SearchIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zM16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProductsPage() {
  const { data, isLoading, isError, error, refetch } = useProducts();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <header className="flex flex-col gap-2">
          <p className="text-sm font-medium text-primary">Catálogo</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Produtos
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Consulte, cadastre e gerencie o catálogo de produtos do StockFlow.
          </p>
        </header>

        <Button
          onClick={() => setIsCreateOpen(true)}
          leftIcon={
            <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          }
        >
          Novo produto
        </Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-md">
          <Input
            disabled
            placeholder="Buscar por nome ou SKU..."
            aria-label="Buscar produtos"
            leftIcon={<SearchIcon />}
          />
          <p className="mt-2 text-xs text-muted-foreground">Busca disponível em breve.</p>
        </div>
      </div>

      <ProductTableCard
        products={data?.data}
        total={data?.total}
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={() => void refetch()}
        onEdit={setEditingProduct}
        onDelete={setDeletingProduct}
      />

      <CreateProductDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />

      <EditProductDialog
        product={editingProduct}
        open={Boolean(editingProduct)}
        onOpenChange={(open) => {
          if (!open) setEditingProduct(null);
        }}
      />

      <DeleteProductDialog
        product={deletingProduct}
        open={Boolean(deletingProduct)}
        onOpenChange={(open) => {
          if (!open) setDeletingProduct(null);
        }}
      />
    </div>
  );
}
