"use client";

import { useTranslations } from "next-intl";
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

const EXPORT_FORMATS: ExportFormat[] = ["csv", "xlsx", "pdf"];

export type ExportMenuProps = {
  sheet: ExportSheet;
  disabled?: boolean;
  className?: string;
};

export function ExportMenu({ sheet, disabled = false, className }: ExportMenuProps) {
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
      if (sheet.rows.length === 0) {
        showWarning(t("noData"));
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

        showSuccess(t(`success.${format}`));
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
    [isDarkMode, sheet, t],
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
