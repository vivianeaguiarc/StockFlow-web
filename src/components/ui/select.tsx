import type { ReactNode, SelectHTMLAttributes } from "react";
import { forwardRef, useId } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/utils/cn";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectSize = "sm" | "md" | "lg";

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  options: SelectOption[];
  placeholder?: string;
  hasError?: boolean;
  error?: string;
  selectSize?: SelectSize;
  label?: string;
  hint?: ReactNode;
  required?: boolean;
  emptyMessage?: string;
  isLoading?: boolean;
  loadingMessage?: string;
}

const sizeStyles: Record<SelectSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-3 text-sm",
  lg: "h-11 px-4 text-sm",
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    className,
    options,
    placeholder = "Selecione uma opção",
    hasError = false,
    error,
    selectSize = "md",
    label,
    hint,
    required = false,
    emptyMessage = "Nenhuma opção disponível",
    isLoading = false,
    loadingMessage = "Carregando opções...",
    disabled,
    id: idProp,
    "aria-describedby": ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const selectId = idProp ?? generatedId;
  const errorId = error ? `${selectId}-error` : undefined;
  const describedBy = [ariaDescribedBy, errorId].filter(Boolean).join(" ") || undefined;
  const isDisabled = disabled || isLoading;
  const showEmptyState = !isLoading && options.length === 0;

  const select = (
    <select
      ref={ref}
      id={selectId}
      disabled={isDisabled || showEmptyState}
      aria-invalid={hasError || Boolean(error) || undefined}
      aria-describedby={describedBy}
      aria-busy={isLoading || undefined}
      className={cn(
        "flex w-full rounded-lg border bg-surface text-foreground shadow-sm",
        "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
        hasError || error
          ? "border-destructive focus-visible:ring-destructive"
          : "border-border hover:border-muted-foreground/30",
        sizeStyles[selectSize],
        className,
      )}
      {...props}
    >
      <option value="" disabled>
        {isLoading ? loadingMessage : showEmptyState ? emptyMessage : placeholder}
      </option>
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  );

  if (!label && !error) {
    return select;
  }

  return (
    <div className="flex flex-col gap-2">
      {label ? (
        <Label htmlFor={selectId} required={required} hint={hint}>
          {label}
        </Label>
      ) : null}
      {select}
      {error ? (
        <p id={errorId} className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
});
