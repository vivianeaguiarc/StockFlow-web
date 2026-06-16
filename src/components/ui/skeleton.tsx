import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export type SkeletonVariant = "text" | "circular" | "rectangular";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
}

const variantStyles: Record<SkeletonVariant, string> = {
  text: "h-4 w-full rounded-md",
  circular: "rounded-full",
  rectangular: "rounded-lg",
};

export function Skeleton({
  variant = "rectangular",
  width,
  height,
  className,
  style,
  "aria-label": ariaLabel = "Carregando conteúdo",
  ...props
}: SkeletonProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={ariaLabel}
      className={cn(
        "animate-pulse bg-gradient-to-r from-muted via-muted/50 to-muted",
        variantStyles[variant],
        className,
      )}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
        ...style,
      }}
      {...props}
    />
  );
}
