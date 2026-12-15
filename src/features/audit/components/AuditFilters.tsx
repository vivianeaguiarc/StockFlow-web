"use client";

import { useTranslations } from "next-intl";

import { Button, Label } from "@/components/ui";
import { AUDIT_ACTION_VALUES, AUDIT_ENTITY_VALUES } from "@/features/audit/constants/audit-labels";
import type { AuditAction } from "@/features/audit/types/audit";
import type { AuditFilters as AuditFilterValues } from "@/features/audit/types/audit-filters";
import { cn } from "@/utils/cn";

const selectClassName = cn(
  "flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground shadow-sm",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "hover:border-muted-foreground/30",
);

export type AuditFiltersProps = {
  action?: AuditAction;
  entity?: AuditFilterValues["entity"];
  hasActiveFilters?: boolean;
  isFetching?: boolean;
  onActionChange: (action?: AuditAction) => void;
  onEntityChange: (entity?: AuditFilterValues["entity"]) => void;
  onReset: () => void;
};

export function AuditFilters({
  action,
  entity,
  hasActiveFilters = false,
  isFetching = false,
  onActionChange,
  onEntityChange,
  onReset,
}: AuditFiltersProps) {
  const t = useTranslations("audit");
  const tTable = useTranslations("common.table");

  return (
    <section
      className="flex flex-col gap-4 rounded-xl border border-border/80 bg-surface/50 p-4 shadow-sm"
      aria-label={t("filtersAria")}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">{tTable("filters")}</h2>
          <p className="text-xs text-muted-foreground">{t("filtersDescription")}</p>
        </div>

        {hasActiveFilters ? (
          <Button type="button" variant="outline" size="sm" onClick={onReset} disabled={isFetching}>
            {tTable("clearFilters")}
          </Button>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="audit-action-filter">{tTable("action")}</Label>
          <select
            id="audit-action-filter"
            value={action ?? ""}
            onChange={(event) =>
              onActionChange(event.target.value ? (event.target.value as AuditAction) : undefined)
            }
            className={selectClassName}
            disabled={isFetching}
          >
            <option value="">{tTable("allActions")}</option>
            {AUDIT_ACTION_VALUES.map((value) => (
              <option key={value} value={value}>
                {t(`actions.${value}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="audit-entity-filter">{tTable("entity")}</Label>
          <select
            id="audit-entity-filter"
            value={entity ?? ""}
            onChange={(event) =>
              onEntityChange(
                event.target.value
                  ? (event.target.value as AuditFilterValues["entity"])
                  : undefined,
              )
            }
            className={selectClassName}
            disabled={isFetching}
          >
            <option value="">{tTable("allEntities")}</option>
            {AUDIT_ENTITY_VALUES.map((value) => (
              <option key={value} value={value}>
                {t(`entities.${value}`)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
