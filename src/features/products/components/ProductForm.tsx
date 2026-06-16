"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Input, Label } from "@/components/ui";
import {
  productFormDefaultValues,
  type ProductFormValues,
  productSchema,
} from "@/features/products/schemas/product-schema";
import type { ProductStatus } from "@/features/products/types/product";
import { cn } from "@/utils/cn";

const statusOptions: { value: ProductStatus; label: string }[] = [
  { value: "active", label: "Ativo" },
  { value: "inactive", label: "Inativo" },
  { value: "low_stock", label: "Estoque baixo" },
  { value: "out_of_stock", label: "Sem estoque" },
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

export function ProductForm({
  formId,
  initialData,
  isSubmitting = false,
  onSubmit,
}: ProductFormProps) {
  const {
    register,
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
            placeholder="Ex.: NB-PRO-15"
            hasError={Boolean(errors.sku)}
            disabled={isSubmitting}
            aria-describedby={errors.sku ? `${formId}-sku-error` : undefined}
            {...register("sku")}
          />
          <FieldError id={`${formId}-sku-error`} message={errors.sku?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-categoryId`} required hint="ID da categoria no sistema">
            Categoria
          </Label>
          <Input
            id={`${formId}-categoryId`}
            placeholder="Ex.: cat-001"
            hasError={Boolean(errors.categoryId)}
            disabled={isSubmitting}
            aria-describedby={errors.categoryId ? `${formId}-categoryId-error` : undefined}
            {...register("categoryId")}
          />
          <FieldError id={`${formId}-categoryId-error`} message={errors.categoryId?.message} />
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
            disabled={isSubmitting}
            aria-describedby={errors.quantity ? `${formId}-quantity-error` : undefined}
            {...register("quantity", { valueAsNumber: true })}
          />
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
            min={0}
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
