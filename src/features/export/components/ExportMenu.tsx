"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { showError, showSuccess, showWarning } from "@/components/feedback/toast";
import { Button, Spinner } from "@/components/ui";
import type { ExportFormat, ExportSheet } from "@/features/export/utils/types";
import { recordNotificationEvent } from "@/features/notifications/utils/notification-events";
import { useThemeContext } from "@/providers/theme-provider";
import { cn } from "@/utils/cn";

const EXPORT_FORMATS: ExportFormat[] = ["csv", "xlsx", "pdf"];

/**
 * Carrega o exportador só quando o usuário escolhe o formato. As bibliotecas de
 * Excel e PDF são pesadas e não precisam entrar no carregamento das páginas.
 */
export async function runExport(
  format: ExportFormat,
  sheet: ExportSheet,
  options: { isDarkMode: boolean },
): Promise<void> {
  switch (format) {
    case "csv": {
      const { exportToCsv } = await import("@/features/export/csv/export-to-csv");
      exportToCsv(sheet);
      return;
    }
    case "xlsx": {
      const { exportToExcel } = await import("@/features/export/excel/export-to-excel");
      await exportToExcel(sheet);
      return;
    }
    case "pdf": {
      const { exportToPdf } = await import("@/features/export/pdf/export-to-pdf");
      exportToPdf(sheet, options);
      return;
    }
  }
}

export type LoadedExportSheet = {
  sheet: ExportSheet;
  /** Total de registros com os filtros atuais; maior que as linhas quando houve corte. */
  total: number;
};

export type ExportMenuProps = {
  /**
   * Busca os dados no momento da exportação, com os filtros atuais e todas as
   * páginas (não só a que está na tela).
   */
  loadSheet: () => Promise<LoadedExportSheet>;
  disabled?: boolean;
  className?: string;
};

export function ExportMenu({ loadSheet, disabled = false, className }: ExportMenuProps) {
  const t = useTranslations("export");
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
      setIsExporting(true);
      setOpen(false);

      try {
        const { sheet, total } = await loadSheet();

        if (sheet.rows.length === 0) {
          showWarning(t("noData"));
          return;
        }

        // Deixa o navegador pintar o estado "exportando" antes do trabalho pesado.
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        await runExport(format, sheet, { isDarkMode });

        if (sheet.rows.length < total) {
          showWarning(t("truncated", { exported: sheet.rows.length, total }));
        } else {
          showSuccess(t(`success.${format}`));
        }

        recordNotificationEvent({
          title: t("notificationTitle"),
          description: t("notificationDescription", {
            title: sheet.title,
            format: format.toUpperCase(),
          }),
          type: "SUCCESS",
          priority: "LOW",
          source: "export",
        });
      } catch {
        showError(t("error"));
      } finally {
        setIsExporting(false);
      }
    },
    [isDarkMode, loadSheet, t],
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
            <Spinner size="sm" label={t("exportingAria")} />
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
        {isExporting ? t("exporting") : t("action")}
      </Button>

      {open ? (
        <div
          role="menu"
          aria-label={t("menuAria")}
          className={cn(
            "absolute right-0 z-40 mt-2 min-w-[11rem] overflow-hidden rounded-lg border border-border bg-surface shadow-lg",
            "ring-1 ring-border/60",
          )}
        >
          {EXPORT_FORMATS.map((format) => (
            <button
              key={format}
              type="button"
              role="menuitem"
              className={cn(
                "flex w-full items-center px-3 py-2.5 text-left text-sm text-foreground transition-colors",
                "hover:bg-muted/70 focus-visible:bg-muted/70 focus-visible:outline-none",
              )}
              onClick={() => void handleExport(format)}
            >
              {t(`formats.${format}`)}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
