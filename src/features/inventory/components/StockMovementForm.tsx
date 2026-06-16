"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";

import { Alert, Input, Label, Select } from "@/components/ui";
import { INVENTORY_PRODUCT_SELECT_FILTERS } from "@/features/inventory/constants/product-select-filters";
import {
  formValuesToCreatePayload,
  getQuantityFieldConfig,
  getReasonPlaceholder,
  stockMovementFormDefaultValues,
  type StockMovementFormValues,
  stockMovementSchema,
} from "@/features/inventory/schemas/stock-movement-schema";
import type { StockMovementType } from "@/features/inventory/types/stock-movement";
import { useProducts } from "@/features/products/hooks/use-products";
import { cn } from "@/utils/cn";

const movementTypeOptions: { value: StockMovementType; label: string; description: string }[] = [
  {
    value: "ENTRY",
    label: "Entrada",
    description: "Adiciona unidades ao estoque do produto.",
  },
  {
    value: "EXIT",
    label: "Saída",
    description: "Remove unidades do estoque do produto.",
  },
  {
    value: "ADJUSTMENT",
    label: "Ajuste",
    description: "Define a quantidade final após inventário ou correção.",
  },
];

const fieldClassName = cn(
  "flex w-full rounded-lg border bg-surface text-foreground shadow-sm",
  "placeholder:text-muted-foreground/80",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "border-border hover:border-muted-foreground/30",
  "h-auto min-h-[5.5rem] resize-y py-2.5 px-3 text-sm",
);

const fieldErrorClassName = "border-destructive focus-visible:ring-destructive";

export type StockMovementFormProps = {
  formId: string;
  isSubmitting?: boolean;
  onSubmit: (values: StockMovementFormValues) => void;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className="text-sm text-destructive" role="alert">
      {message}
    </p>
  );
}

export function StockMovementForm({
  formId,
  isSubmitting = false,
  onSubmit,
}: StockMovementFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<StockMovementFormValues>({
    resolver: zodResolver(stockMovementSchema),
    defaultValues: stockMovementFormDefaultValues,
  });

  const movementType = watch("movementType");
  const productId = watch("productId");
  const quantity = watch("quantity");

  const {
    data: productsData,
    isLoading: isProductsLoading,
    isError: isProductsError,
    error: productsError,
  } = useProducts(INVENTORY_PRODUCT_SELECT_FILTERS);

  const products = productsData?.data ?? [];

  const productOptions = useMemo(
    () =>
      products.map((product) => ({
        value: product.id,
        label: `${product.name} (${product.sku}) — ${product.quantity.toLocaleString("pt-BR")} un.`,
      })),
    [products],
  );

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === productId),
    [products, productId],
  );

  const quantityConfig = getQuantityFieldConfig(movementType);
  const isProductFieldDisabled = isSubmitting || isProductsLoading;
  const hasNoProducts = !isProductsLoading && !isProductsError && productOptions.length === 0;

  const stockInsufficient =
    movementType === "EXIT" &&
    selectedProduct !== undefined &&
    Number.isFinite(quantity) &&
    quantity > selectedProduct.quantity;

  useEffect(() => {
    if (stockInsufficient) {
      setError("quantity", {
        type: "manual",
        message: `Estoque insuficiente. Disponível: ${selectedProduct?.quantity.toLocaleString("pt-BR")} un.`,
      });
      return;
    }

    if (errors.quantity?.type === "manual") {
      clearErrors("quantity");
    }
  }, [stockInsufficient, selectedProduct, setError, clearErrors, errors.quantity?.type]);

  const projectedQuantity = useMemo(() => {
    if (!selectedProduct || !Number.isFinite(quantity)) return null;

    switch (movementType) {
      case "ENTRY":
        return selectedProduct.quantity + quantity;
      case "EXIT":
        return Math.max(0, selectedProduct.quantity - quantity);
      case "ADJUSTMENT":
        return quantity;
      default:
        return null;
    }
  }, [movementType, quantity, selectedProduct]);

  const handleValidSubmit = (values: StockMovementFormValues) => {
    if (
      values.movementType === "EXIT" &&
      selectedProduct &&
      values.quantity > selectedProduct.quantity
    ) {
      setError("quantity", {
        type: "manual",
        message: `Estoque insuficiente. Disponível: ${selectedProduct.quantity.toLocaleString("pt-BR")} un.`,
      });
      return;
    }

    onSubmit(values);
  };

  const selectedMovement = movementTypeOptions.find((option) => option.value === movementType);

  return (
    <form
      id={formId}
      onSubmit={handleSubmit(handleValidSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Controller
            name="movementType"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                id={`${formId}-movementType`}
                label="Tipo de movimentação"
                required
                options={movementTypeOptions.map((option) => ({
                  value: option.value,
                  label: option.label,
                }))}
                disabled={isSubmitting}
                value={field.value}
                onChange={(event) => field.onChange(event.target.value as StockMovementType)}
              />
            )}
          />
          {selectedMovement ? (
            <p className="text-xs text-muted-foreground">{selectedMovement.description}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Controller
            name="productId"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                id={`${formId}-productId`}
                label="Produto"
                required
                placeholder="Selecione um produto"
                options={productOptions}
                hasError={Boolean(errors.productId) || isProductsError}
                error={
                  errors.productId?.message ??
                  (isProductsError
                    ? (productsError?.message ??
                      "Não foi possível carregar os produtos. Tente novamente.")
                    : undefined)
                }
                isLoading={isProductsLoading}
                loadingMessage="Carregando produtos..."
                emptyMessage="Nenhum produto ativo disponível"
                disabled={isProductFieldDisabled || hasNoProducts}
                value={field.value ?? ""}
                onChange={(event) => field.onChange(event.target.value)}
              />
            )}
          />
        </div>

        {selectedProduct ? (
          <div className="sm:col-span-2">
            <Alert variant="info" title="Estoque atual">
              <span className="tabular-nums">
                {selectedProduct.name}:{" "}
                <strong>{selectedProduct.quantity.toLocaleString("pt-BR")}</strong> unidades em
                estoque
              </span>
            </Alert>
          </div>
        ) : null}

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-quantity`} required hint={quantityConfig.hint}>
            {quantityConfig.label}
          </Label>
          <Input
            id={`${formId}-quantity`}
            type="number"
            min={quantityConfig.min}
            step={quantityConfig.step}
            inputMode="numeric"
            placeholder={quantityConfig.placeholder}
            hasError={Boolean(errors.quantity)}
            disabled={isSubmitting}
            aria-describedby={errors.quantity ? `${formId}-quantity-error` : undefined}
            {...register("quantity", { valueAsNumber: true })}
          />
          <FieldError id={`${formId}-quantity-error`} message={errors.quantity?.message} />
        </div>

        {projectedQuantity !== null && selectedProduct ? (
          <div className="flex flex-col justify-end gap-1 rounded-lg border border-border/80 bg-muted/20 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Saldo previsto
            </p>
            <p className="text-lg font-semibold tabular-nums text-foreground">
              {projectedQuantity.toLocaleString("pt-BR")} un.
            </p>
          </div>
        ) : null}

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor={`${formId}-reason`} required>
            Motivo
          </Label>
          <Input
            id={`${formId}-reason`}
            placeholder={getReasonPlaceholder(movementType)}
            hasError={Boolean(errors.reason)}
            disabled={isSubmitting}
            aria-describedby={errors.reason ? `${formId}-reason-error` : undefined}
            {...register("reason")}
          />
          <FieldError id={`${formId}-reason-error`} message={errors.reason?.message} />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor={`${formId}-notes`}>Observações</Label>
          <textarea
            id={`${formId}-notes`}
            rows={3}
            placeholder="Informações complementares (opcional)"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.notes) || undefined}
            aria-describedby={errors.notes ? `${formId}-notes-error` : undefined}
            className={cn(fieldClassName, errors.notes && fieldErrorClassName)}
            {...register("notes")}
          />
          <FieldError id={`${formId}-notes-error`} message={errors.notes?.message} />
        </div>
      </div>
    </form>
  );
}
