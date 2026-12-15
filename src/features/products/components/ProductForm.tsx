"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";

import { Input, Label, Select } from "@/components/ui";
import { useCategories } from "@/features/categories/hooks/use-categories";
import { ACTIVE_CATEGORIES_SELECT_FILTERS } from "@/features/products/constants/category-select-filters";
import {
  productFormDefaultValues,
  type ProductFormValues,
  productSchema,
} from "@/features/products/schemas/product-schema";
import type { ProductEditableStatus } from "@/features/products/types/product";
import { cn } from "@/utils/cn";

/** "Estoque baixo" e "Sem estoque" não são escolhas: derivam da quantidade. */
const statusOptions: { value: ProductEditableStatus; label: string }[] = [
  { value: "active", label: "Ativo" },
  { value: "inactive", label: "Inativo" },
];

const fieldClassName = cn(
  "flex w-full rounded-lg border bg-surface text-foreground shadow-sm",
  "placeholder:text-muted-foreground/80",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "border-border hover:border-muted-foreground/30",
  "h-10 px-3 text-sm",
);

const fieldErrorClassName = "border-destructive focus-visible:ring-destructive";

export type ProductFormProps = {
  formId: string;
  initialData?: Partial<ProductFormValues>;
  selectedCategoryLabel?: string;
  /**
   * Na edição a quantidade fica bloqueada: o backend não aceita alterá-la por
   * aqui, só por movimentação de estoque.
   */
  mode?: "create" | "edit";
  isSubmitting?: boolean;
  onSubmit: (values: ProductFormValues) => void;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className="text-sm text-destructive" role="alert">
      {message}
    </p>
  );
}

function FieldHint({ message }: { message: string }) {
  return <p className="text-xs text-muted-foreground">{message}</p>;
}

export function ProductForm({
  formId,
  initialData,
  selectedCategoryLabel,
  mode = "create",
  isSubmitting = false,
  onSubmit,
}: ProductFormProps) {
  const isEditing = mode === "edit";

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      ...productFormDefaultValues,
      ...initialData,
    },
  });

  const {
    data: categoriesData,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    error: categoriesError,
  } = useCategories(ACTIVE_CATEGORIES_SELECT_FILTERS);

  const categoryOptions = useMemo(() => {
    const options =
      categoriesData?.data.map((category) => ({
        value: category.id,
        label: category.name,
      })) ?? [];

    const selectedCategoryId = initialData?.categoryId?.trim();

    if (selectedCategoryId && !options.some((option) => option.value === selectedCategoryId)) {
      options.unshift({
        value: selectedCategoryId,
        label: selectedCategoryLabel?.trim() || `Categoria (${selectedCategoryId})`,
      });
    }

    return options;
  }, [categoriesData?.data, initialData?.categoryId, selectedCategoryLabel]);

  const isCategoryFieldDisabled = isSubmitting || isCategoriesLoading;
  const hasNoCategories =
    !isCategoriesLoading && !isCategoriesError && categoryOptions.length === 0;

  useEffect(() => {
    reset({
      ...productFormDefaultValues,
      ...initialData,
    });
  }, [initialData, reset]);

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor={`${formId}-name`} required>
            Nome
          </Label>
          <Input
            id={`${formId}-name`}
            autoComplete="off"
            placeholder="Ex.: Notebook Pro 15"
            hasError={Boolean(errors.name)}
            disabled={isSubmitting}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            {...register("name")}
          />
          <FieldError id={`${formId}-name-error`} message={errors.name?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-sku`} required>
            SKU
          </Label>
          <Input
            id={`${formId}-sku`}
            autoComplete="off"
            spellCheck={false}
            placeholder="Ex.: NB-PRO-15"
            hasError={Boolean(errors.sku)}
            disabled={isSubmitting}
            aria-describedby={errors.sku ? `${formId}-sku-error` : undefined}
            {...register("sku")}
          />
          <FieldError id={`${formId}-sku-error`} message={errors.sku?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                id={`${formId}-categoryId`}
                label="Categoria"
                required
                placeholder="Selecione uma categoria"
                options={categoryOptions}
                hasError={Boolean(errors.categoryId) || isCategoriesError}
                error={
                  errors.categoryId?.message ??
                  (isCategoriesError
                    ? (categoriesError?.message ??
                      "Não foi possível carregar as categorias. Tente novamente.")
                    : undefined)
                }
                isLoading={isCategoriesLoading}
                loadingMessage="Carregando categorias..."
                emptyMessage="Nenhuma categoria ativa disponível"
                disabled={isCategoryFieldDisabled || hasNoCategories}
                value={field.value ?? ""}
                onChange={(event) => field.onChange(event.target.value)}
              />
            )}
          />
          {hasNoCategories ? (
            <FieldHint message="Cadastre uma categoria ativa antes de vincular o produto." />
          ) : null}
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor={`${formId}-description`}>Descrição</Label>
          <textarea
            id={`${formId}-description`}
            rows={3}
            placeholder="Descrição opcional do produto"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.description) || undefined}
            aria-describedby={errors.description ? `${formId}-description-error` : undefined}
            className={cn(
              fieldClassName,
              "h-auto min-h-[5.5rem] resize-y py-2.5",
              errors.description && fieldErrorClassName,
            )}
            {...register("description")}
          />
          <FieldError id={`${formId}-description-error`} message={errors.description?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-quantity`} required>
            Quantidade
          </Label>
          <Input
            id={`${formId}-quantity`}
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            hasError={Boolean(errors.quantity)}
            disabled={isSubmitting || isEditing}
            aria-describedby={
              isEditing
                ? `${formId}-quantity-hint`
                : errors.quantity
                  ? `${formId}-quantity-error`
                  : undefined
            }
            {...register("quantity", { valueAsNumber: true })}
          />
          {isEditing ? (
            <p id={`${formId}-quantity-hint`} className="text-xs text-muted-foreground">
              Para alterar o estoque, registre uma movimentação.
            </p>
          ) : null}
          <FieldError id={`${formId}-quantity-error`} message={errors.quantity?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-minQuantity`} required>
            Estoque mínimo
          </Label>
          <Input
            id={`${formId}-minQuantity`}
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            hasError={Boolean(errors.minQuantity)}
            disabled={isSubmitting}
            aria-describedby={errors.minQuantity ? `${formId}-minQuantity-error` : undefined}
            {...register("minQuantity", { valueAsNumber: true })}
          />
          <FieldError id={`${formId}-minQuantity-error`} message={errors.minQuantity?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-price`} required>
            Preço
          </Label>
          <Input
            id={`${formId}-price`}
            type="number"
            min={0.01}
            step="0.01"
            inputMode="decimal"
            placeholder="0,00"
            hasError={Boolean(errors.price)}
            disabled={isSubmitting}
            aria-describedby={errors.price ? `${formId}-price-error` : undefined}
            {...register("price", { valueAsNumber: true })}
          />
          <FieldError id={`${formId}-price-error`} message={errors.price?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-status`} required>
            Status
          </Label>
          <select
            id={`${formId}-status`}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.status) || undefined}
            aria-describedby={errors.status ? `${formId}-status-error` : undefined}
            className={cn(fieldClassName, errors.status && fieldErrorClassName)}
            {...register("status")}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError id={`${formId}-status-error`} message={errors.status?.message} />
        </div>
      </div>
    </form>
  );
}
