"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";

import { Badge, Button, DataTableColumnHeader } from "@/components/ui";
import type { AuditLog } from "@/features/audit/types/audit";
import {
  formatAuditDateTime,
  getAuditActionBadgeVariant,
} from "@/features/audit/utils/audit-format";

export type AuditColumnActions = {
  onViewDetails?: (log: AuditLog) => void;
};

export function useAuditColumns({
  onViewDetails,
}: AuditColumnActions): ColumnDef<AuditLog, unknown>[] {
  const t = useTranslations("audit");
  const tTable = useTranslations("common.table");
  const locale = useLocale();

  return useMemo(
    () => [
      {
        accessorKey: "action",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("action")} />,
        cell: ({ row }) => {
          const action = row.original.action;

          return (
            <Badge variant={getAuditActionBadgeVariant(action)} dot>
              {t(`actions.${action}`)}
            </Badge>
          );
        },
      },
      {
        accessorKey: "entity",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("entity")} />,
        cell: ({ row }) => (
          <div className="flex flex-col gap-0.5">
            <span className="font-medium text-foreground">
              {t(`entities.${row.original.entity}`)}
            </span>
            {row.original.entityId ? (
              <span className="text-xs text-muted-foreground">
                {t("entityId", { id: row.original.entityId })}
              </span>
            ) : null}
          </div>
        ),
      },
      {
        id: "user",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("user")} />,
        cell: ({ row }) => {
          const log = row.original;

          if (log.userName?.trim()) {
            return <span className="text-foreground">{log.userName.trim()}</span>;
          }

          if (log.userId) {
            return <span className="text-foreground">{t("userId", { id: log.userId })}</span>;
          }

          return <span className="text-foreground">{t("userFallback")}</span>;
        },
        meta: { hideOnMobile: true },
      },
      {
        accessorKey: "createdAt",
        header: ({ column }) => <DataTableColumnHeader column={column} title={tTable("date")} />,
        cell: ({ row }) => (
          <time className="text-muted-foreground" dateTime={row.original.createdAt}>
            {formatAuditDateTime(row.original.createdAt, locale)}
          </time>
        ),
        meta: { hideOnMobile: true },
      },
      {
        id: "details",
        enableSorting: false,
        header: () => <span className="sr-only">{tTable("detailsSr")}</span>,
        cell: ({ row }) => {
          const log = row.original;

          return (
            <div className="flex justify-end">
              {onViewDetails ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-10 px-3"
                  onClick={() => onViewDetails(log)}
                  aria-label={tTable("detailsAria", { id: log.id })}
                >
                  {tTable("details")}
                </Button>
              ) : null}
            </div>
          );
        },
        meta: { align: "right" },
      },
    ],
    [locale, onViewDetails, t, tTable],
  );
}
