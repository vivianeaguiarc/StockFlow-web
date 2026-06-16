"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { Badge, Button, DataTableColumnHeader } from "@/components/ui";
import type { AuditLog } from "@/features/audit/types/audit";
import {
  formatAuditDateTime,
  getAuditActionBadgeVariant,
  getAuditActionLabel,
  getAuditEntityLabel,
  getAuditUserLabel,
} from "@/features/audit/utils/audit-format";

export type AuditColumnActions = {
  onViewDetails?: (log: AuditLog) => void;
};

export function getAuditColumns({
  onViewDetails,
}: AuditColumnActions): ColumnDef<AuditLog, unknown>[] {
  return [
    {
      accessorKey: "action",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Ação" />,
      cell: ({ row }) => {
        const action = row.original.action;

        return (
          <Badge variant={getAuditActionBadgeVariant(action)} dot>
            {getAuditActionLabel(action)}
          </Badge>
        );
      },
    },
    {
      accessorKey: "entity",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Entidade" />,
      cell: ({ row }) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-medium text-foreground">
            {getAuditEntityLabel(row.original.entity)}
          </span>
          {row.original.entityId ? (
            <span className="text-xs text-muted-foreground">ID {row.original.entityId}</span>
          ) : null}
        </div>
      ),
    },
    {
      id: "user",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Usuário" />,
      cell: ({ row }) => <span className="text-foreground">{getAuditUserLabel(row.original)}</span>,
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => <DataTableColumnHeader column={column} title="Data" />,
      cell: ({ row }) => (
        <time className="text-muted-foreground" dateTime={row.original.createdAt}>
          {formatAuditDateTime(row.original.createdAt)}
        </time>
      ),
    },
    {
      id: "details",
      enableSorting: false,
      header: () => <span className="sr-only">Detalhes</span>,
      cell: ({ row }) => {
        const log = row.original;

        return (
          <div className="flex justify-end">
            {onViewDetails ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onViewDetails(log)}
                aria-label={`Ver detalhes do log ${log.id}`}
              >
                Ver detalhes
              </Button>
            ) : null}
          </div>
        );
      },
      meta: { align: "right" },
    },
  ];
}
