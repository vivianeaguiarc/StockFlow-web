"use client";

import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui";
import { Can } from "@/features/auth/components/Can";
import { ExportMenu } from "@/features/export/components/ExportMenu";
import { fetchAllPages } from "@/features/export/utils/fetch-all-pages";
import { buildInventoryExportSheet } from "@/features/export/utils/map-inventory-export";
import { CreateStockMovementDialog } from "@/features/inventory/components/CreateStockMovementDialog";
import { StockMovementFilters } from "@/features/inventory/components/StockMovementFilters";
import { StockMovementPagination } from "@/features/inventory/components/StockMovementPagination";
import { StockMovementTableCard } from "@/features/inventory/components/StockMovementTable";
import { INVENTORY_PRODUCT_FILTER_OPTIONS } from "@/features/inventory/constants/product-select-filters";
import { useStockMovementFilters } from "@/features/inventory/hooks/use-stock-movement-filters";
import { useStockMovements } from "@/features/inventory/hooks/use-stock-movements";
import { getTotalPages } from "@/features/inventory/utils/stock-movement-list";
import { useProducts } from "@/features/products/hooks/use-products";
import { ActiveTenantBadge } from "@/features/tenant/components/ActiveTenantBadge";
import { useRepositories } from "@/services/repositories";

export function InventoryPage() {
  const {
    filters,
    setPage,
    setLimit,
    setMovementType,
    setProductId,
    resetFilters,
    hasActiveFilters,
  } = useStockMovementFilters();

  const { data, isLoading, isFetching, isError, error, refetch } = useStockMovements(filters);
  const { data: productsData } = useProducts(INVENTORY_PRODUCT_FILTER_OPTIONS);
  const productOptions = useMemo(
    () =>
      (productsData?.data ?? [])
        .map((product) => ({ id: product.id, label: `${product.name} (${product.sku})` }))
        .sort((a, b) => a.label.localeCompare(b.label, "pt-BR")),
    [productsData?.data],
  );
  const t = useTranslations("inventory");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const movements = data?.data ?? [];

  const { stockMovements: stockMovementRepository } = useRepositories();
  const loadExportSheet = useCallback(async () => {
    const { items, total } = await fetchAllPages((page, limit) =>
      stockMovementRepository.findAll({ ...filters, page, limit }),
    );
    return { sheet: buildInventoryExportSheet(items), total };
  }, [filters, stockMovementRepository]);
  const total = data?.total ?? 0;
  const page = data?.page ?? filters.page;
  const limit = data?.limit ?? filters.limit;
  const totalPages = getTotalPages(total, limit, data?.totalPages);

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

          <Can permission="inventory:create">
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
              {t("newMovement")}
            </Button>
          </Can>
        </div>
      </div>

      <StockMovementFilters
        productId={filters.productId}
        products={productOptions}
        movementType={filters.movementType}
        hasActiveFilters={hasActiveFilters}
        isFetching={isFetching}
        onProductChange={setProductId}
        onMovementTypeChange={setMovementType}
        onReset={resetFilters}
      />

      <StockMovementTableCard
        movements={movements}
        total={total}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        error={error}
        hasActiveFilters={hasActiveFilters}
        onRetry={() => void refetch()}
        onResetFilters={resetFilters}
        footer={
          <StockMovementPagination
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

      <CreateStockMovementDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </div>
  );
}
