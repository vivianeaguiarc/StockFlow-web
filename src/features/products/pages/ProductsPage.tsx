"use client";

import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui";
import { Can } from "@/features/auth/components/Can";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { useCategories } from "@/features/categories/hooks/use-categories";
import { ExportMenu } from "@/features/export/components/ExportMenu";
import { fetchAllPages } from "@/features/export/utils/fetch-all-pages";
import { buildProductsExportSheet } from "@/features/export/utils/map-products-export";
import { CreateProductDialog } from "@/features/products/components/CreateProductDialog";
import { DeleteProductDialog } from "@/features/products/components/DeleteProductDialog";
import { EditProductDialog } from "@/features/products/components/EditProductDialog";
import { ProductFilters } from "@/features/products/components/ProductFilters";
import { ProductPagination } from "@/features/products/components/ProductPagination";
import { ProductTableCard } from "@/features/products/components/ProductTable";
import { CATEGORY_LOOKUP_FILTERS } from "@/features/products/constants/category-select-filters";
import { useProductFilters } from "@/features/products/hooks/use-product-filters";
import { useProducts } from "@/features/products/hooks/use-products";
import type { Product } from "@/features/products/types/product";
import { PRODUCT_SORT } from "@/features/products/types/product-filters";
import {
  getCategoryFilterOptions,
  getTotalPages,
  withCategoryNames,
} from "@/features/products/utils/product-list";
import { ActiveTenantBadge } from "@/features/tenant/components/ActiveTenantBadge";
import { useServerSorting } from "@/hooks/use-server-sorting";
import { useRepositories } from "@/services/repositories";

export function ProductsPage() {
  const {
    filters,
    searchInput,
    setSearchInput,
    setPage,
    setLimit,
    setStatus,
    setCategoryId,
    setSort,
    resetFilters,
    hasActiveFilters,
  } = useProductFilters();

  const { data, isLoading, isFetching, isError, error, refetch } = useProducts(filters);
  const { data: categoriesData } = useCategories(CATEGORY_LOOKUP_FILTERS);
  const { hasPermission } = usePermissions();
  const t = useTranslations("products");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const categories = useMemo(() => categoriesData?.data ?? [], [categoriesData?.data]);
  const products = useMemo(
    () => withCategoryNames(data?.data ?? [], categories),
    [data?.data, categories],
  );
  const total = data?.total ?? 0;
  const page = data?.page ?? filters.page;
  const limit = data?.limit ?? filters.limit;
  const totalPages = getTotalPages(total, limit, data?.totalPages);

  const categoryOptions = useMemo(() => getCategoryFilterOptions(categories), [categories]);
  const sorting = useServerSorting(filters, PRODUCT_SORT, setSort);

  const { products: productRepository } = useRepositories();
  const loadExportSheet = useCallback(async () => {
    const { items, total } = await fetchAllPages((page, limit) =>
      productRepository.findAll({ ...filters, page, limit }),
    );
    return { sheet: buildProductsExportSheet(withCategoryNames(items, categories)), total };
  }, [categories, filters, productRepository]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <header className="flex flex-col gap-2">
          <ActiveTenantBadge />
          <p className="text-sm font-medium text-primary">{t("eyebrow")}</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
        </header>

        <div className="flex flex-wrap items-center gap-2">
          <Can permission="reports:export">
            <ExportMenu loadSheet={loadExportSheet} disabled={isLoading || isFetching} />
          </Can>

          <Can permission="products:create">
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
              {t("newProduct")}
            </Button>
          </Can>
        </div>
      </div>

      <ProductFilters
        search={searchInput}
        status={filters.status}
        categoryId={filters.categoryId}
        categories={categoryOptions}
        hasActiveFilters={hasActiveFilters}
        isFetching={isFetching}
        onSearchChange={setSearchInput}
        onStatusChange={setStatus}
        onCategoryChange={setCategoryId}
        onReset={resetFilters}
      />

      <ProductTableCard
        products={products}
        total={total}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        error={error}
        hasActiveFilters={hasActiveFilters}
        onRetry={() => void refetch()}
        onResetFilters={resetFilters}
        sorting={sorting}
        onEdit={hasPermission("products:update") ? setEditingProduct : undefined}
        onDelete={hasPermission("products:delete") ? setDeletingProduct : undefined}
        footer={
          <ProductPagination
            page={page}
            limit={limit}
            total={total}
            totalPages={totalPages}
            isFetching={isFetching}
            onPageChange={setPage}
            onLimitChange={setLimit}
          />
        }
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
