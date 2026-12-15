"use client";

import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";

import { Button } from "@/components/ui";
import { Can } from "@/features/auth/components/Can";
import { usePermissions } from "@/features/auth/hooks/use-permissions";
import { CategoryFilters } from "@/features/categories/components/CategoryFilters";
import { CategoryPagination } from "@/features/categories/components/CategoryPagination";
import { CategoryTableCard } from "@/features/categories/components/CategoryTable";
import { CreateCategoryDialog } from "@/features/categories/components/CreateCategoryDialog";
import { DeleteCategoryDialog } from "@/features/categories/components/DeleteCategoryDialog";
import { EditCategoryDialog } from "@/features/categories/components/EditCategoryDialog";
import { useCategories } from "@/features/categories/hooks/use-categories";
import { useCategoryFilters } from "@/features/categories/hooks/use-category-filters";
import type { Category } from "@/features/categories/types/category";
import { CATEGORY_SORT } from "@/features/categories/types/category-filters";
import { getTotalPages } from "@/features/categories/utils/category-list";
import { ExportMenu } from "@/features/export/components/ExportMenu";
import { fetchAllPages } from "@/features/export/utils/fetch-all-pages";
import { buildCategoriesExportSheet } from "@/features/export/utils/map-categories-export";
import { ActiveTenantBadge } from "@/features/tenant/components/ActiveTenantBadge";
import { useServerSorting } from "@/hooks/use-server-sorting";
import { useRepositories } from "@/services/repositories";

export function CategoriesPage() {
  const {
    filters,
    searchInput,
    setSearchInput,
    setPage,
    setLimit,
    setStatus,
    setSort,
    resetFilters,
    hasActiveFilters,
  } = useCategoryFilters();

  const { data, isLoading, isFetching, isError, error, refetch } = useCategories(filters);
  const { hasPermission } = usePermissions();
  const t = useTranslations("categories");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);

  const categories = data?.data ?? [];
  const sorting = useServerSorting(filters, CATEGORY_SORT, setSort);

  const { categories: categoryRepository } = useRepositories();
  const loadExportSheet = useCallback(async () => {
    const { items, total } = await fetchAllPages((page, limit) =>
      categoryRepository.findAll({ ...filters, page, limit }),
    );
    return { sheet: buildCategoriesExportSheet(items), total };
  }, [categoryRepository, filters]);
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

          <Can permission="categories:create">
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
              {t("newCategory")}
            </Button>
          </Can>
        </div>
      </div>

      <CategoryFilters
        search={searchInput}
        status={filters.status}
        hasActiveFilters={hasActiveFilters}
        isFetching={isFetching}
        onSearchChange={setSearchInput}
        onStatusChange={setStatus}
        onReset={resetFilters}
      />

      <CategoryTableCard
        categories={categories}
        total={total}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        error={error}
        hasActiveFilters={hasActiveFilters}
        onRetry={() => void refetch()}
        onResetFilters={resetFilters}
        sorting={sorting}
        onEdit={hasPermission("categories:update") ? setEditingCategory : undefined}
        onDelete={hasPermission("categories:delete") ? setDeletingCategory : undefined}
        footer={
          <CategoryPagination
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

      <CreateCategoryDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />

      <EditCategoryDialog
        category={editingCategory}
        open={Boolean(editingCategory)}
        onOpenChange={(open) => {
          if (!open) setEditingCategory(null);
        }}
      />

      <DeleteCategoryDialog
        category={deletingCategory}
        open={Boolean(deletingCategory)}
        onOpenChange={(open) => {
          if (!open) setDeletingCategory(null);
        }}
      />
    </div>
  );
}
