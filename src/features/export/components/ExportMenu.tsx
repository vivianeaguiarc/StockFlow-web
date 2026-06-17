"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { showError, showSuccess, showWarning } from "@/components/feedback/toast";
import { Button, Spinner } from "@/components/ui";
import { exportToCsv } from "@/features/export/csv/export-to-csv";
import { exportToExcel } from "@/features/export/excel/export-to-excel";
import { exportToPdf } from "@/features/export/pdf/export-to-pdf";
import type { ExportFormat, ExportSheet } from "@/features/export/utils/types";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { useThemeContext } from "@/providers/theme-provider";
import { cn } from "@/utils/cn";

const EXPORT_OPTIONS: { format: ExportFormat; label: string }[] = [
  { format: "csv", label: "Exportar CSV" },
  { format: "xlsx", label: "Exportar Excel" },
  { format: "pdf", label: "Exportar PDF" },
];

const EXPORT_SUCCESS_MESSAGES: Record<ExportFormat, string> = {
  csv: "Arquivo CSV gerado com sucesso.",
  xlsx: "Arquivo Excel gerado com sucesso.",
  pdf: "Arquivo PDF gerado com sucesso.",
};

export type ExportMenuProps = {
  sheet: ExportSheet;
  disabled?: boolean;
  className?: string;
};

export function ExportMenu({ sheet, disabled = false, className }: ExportMenuProps) {
  const { isDarkMode } = useThemeContext();
  const [open, setOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleExport = useCallback(
    async (format: ExportFormat) => {
      if (sheet.rows.length === 0) {
        showWarning("Nenhum dado disponível para exportar na página atual.");
        return;
      }

      setIsExporting(true);
      setOpen(false);

      try {
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => {
            switch (format) {
              case "csv":
                exportToCsv(sheet);
                break;
              case "xlsx":
                exportToExcel(sheet);
                break;
              case "pdf":
                exportToPdf(sheet, { isDarkMode });
                break;
            }
            resolve();
          });
        });

        showSuccess(EXPORT_SUCCESS_MESSAGES[format]);
        recordNotificationEvent({
          title: "Exportação concluída",
          description: `${sheet.title} exportado em ${format.toUpperCase()}.`,
          type: "SUCCESS",
          priority: "LOW",
          source: "export",
        });
      } catch {
        showError("Não foi possível exportar os dados. Tente novamente.");
      } finally {
        setIsExporting(false);
      }
    },
    [isDarkMode, sheet],
  );

  const isDisabled = disabled || isExporting;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isDisabled}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((current) => !current)}
        leftIcon={
          isExporting ? (
            <Spinner size="sm" label="Exportando" />
          ) : (
            <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3v12m0 0l4-4m-4 4l-4-4M5 21h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )
        }
      >
        {isExporting ? "Exportando..." : "Exportar"}
      </Button>

      {open ? (
        <div
          role="menu"
          aria-label="Opções de exportação"
          className={cn(
            "absolute right-0 z-40 mt-2 min-w-[11rem] overflow-hidden rounded-lg border border-border bg-surface shadow-lg",
            "ring-1 ring-border/60",
          )}
        >
          {EXPORT_OPTIONS.map((option) => (
            <button
              key={option.format}
              type="button"
              role="menuitem"
              className={cn(
                "flex w-full items-center px-3 py-2.5 text-left text-sm text-foreground transition-colors",
                "hover:bg-muted/70 focus-visible:bg-muted/70 focus-visible:outline-none",
              )}
              onClick={() => void handleExport(option.format)}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
