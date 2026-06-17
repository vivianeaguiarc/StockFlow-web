import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";

import { cn } from "@/utils/cn";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  inputSize?: InputSize;
  hasError?: boolean;
  leftIcon?: ReactNode;
}

const sizeStyles: Record<InputSize, string> = {
  sm: "h-9 min-h-9 px-3 text-sm",
  md: "h-11 min-h-11 px-3 text-sm",
  lg: "h-11 min-h-11 px-4 text-sm",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, inputSize = "md", hasError = false, leftIcon, type = "text", disabled, ...props },
  ref,
) {
  return (
    <div className="relative w-full">
      {leftIcon ? (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          {leftIcon}
        </span>
      ) : null}
      <input
        ref={ref}
        type={type}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex w-full rounded-lg border bg-card text-foreground shadow-sm",
          "placeholder:text-muted-foreground/80",
          "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
          hasError
            ? "border-destructive focus-visible:ring-destructive"
            : "border-border hover:border-muted-foreground/30",
          Boolean(leftIcon) && "pl-10",
          sizeStyles[inputSize],
          className,
        )}
        {...props}
      />
    </div>
  );
});
