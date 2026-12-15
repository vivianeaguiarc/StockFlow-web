"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Input, Label } from "@/components/ui";
import {
  categoryFormDefaultValues,
  type CategoryFormValues,
  categorySchema,
} from "@/features/categories/schemas/category-schema";
import type { CategoryStatus } from "@/features/categories/types/category";
import { cn } from "@/utils/cn";

const statusOptions: { value: CategoryStatus; label: string }[] = [
  { value: "active", label: "Ativa" },
  { value: "inactive", label: "Inativa" },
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

export type CategoryFormProps = {
  formId: string;
  initialData?: Partial<CategoryFormValues>;
  isSubmitting?: boolean;
  /**
   * Exibe o campo de status. Na criação fica oculto: pelo contrato da API toda
   * categoria nasce ativa, e o status só muda na edição.
   */
  showStatus?: boolean;
  onSubmit: (values: CategoryFormValues) => void;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className="text-sm text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CategoryForm({
  formId,
  initialData,
  isSubmitting = false,
  showStatus = true,
  onSubmit,
}: CategoryFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      ...categoryFormDefaultValues,
      ...initialData,
    },
  });

  useEffect(() => {
    reset({
      ...categoryFormDefaultValues,
      ...initialData,
    });
  }, [initialData, reset]);

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${formId}-name`} required>
          Nome
        </Label>
        <Input
          id={`${formId}-name`}
          autoComplete="off"
          placeholder="Ex.: Eletrônicos"
          hasError={Boolean(errors.name)}
          disabled={isSubmitting}
          aria-describedby={errors.name ? `${formId}-name-error` : undefined}
          {...register("name")}
        />
        <FieldError id={`${formId}-name-error`} message={errors.name?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${formId}-description`}>Descrição</Label>
        <textarea
          id={`${formId}-description`}
          rows={3}
          placeholder="Descrição opcional da categoria"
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

      {showStatus ? (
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
      ) : null}
    </form>
  );
}
