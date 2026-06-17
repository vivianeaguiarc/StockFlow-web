"use client";

import { useTranslations } from "next-intl";

import { Button, Input, Label } from "@/components/ui";
import { AUDIT_ACTION_VALUES, AUDIT_ENTITY_VALUES } from "@/features/audit/constants/audit-labels";
import type { AuditAction, AuditEntity } from "@/features/audit/types/audit";
import { cn } from "@/utils/cn";

const selectClassName = cn(
  "flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground shadow-sm",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "hover:border-muted-foreground/30",
);

export type AuditFiltersProps = {
  user: string;
  action?: AuditAction;
  entity?: AuditEntity;
  startDate?: string;
  endDate?: string;
  hasActiveFilters?: boolean;
  isFetching?: boolean;
  onUserChange: (value: string) => void;
  onActionChange: (action?: AuditAction) => void;
  onEntityChange: (entity?: AuditEntity) => void;
  onStartDateChange: (value?: string) => void;
  onEndDateChange: (value?: string) => void;
  onReset: () => void;
};

function SearchIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zM16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AuditFilters({
  user,
  action,
  entity,
  startDate,
  endDate,
  hasActiveFilters = false,
  isFetching = false,
  onUserChange,
  onActionChange,
  onEntityChange,
  onStartDateChange,
  onEndDateChange,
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

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
              onEntityChange(event.target.value ? (event.target.value as AuditEntity) : undefined)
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

        <div className="flex flex-col gap-2">
          <Label htmlFor="audit-user-filter">{tTable("user")}</Label>
          <Input
            id="audit-user-filter"
            value={user}
            onChange={(event) => onUserChange(event.target.value)}
            placeholder={t("userPlaceholder")}
            aria-label={t("userAria")}
            leftIcon={<SearchIcon />}
            disabled={isFetching}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="audit-start-date">{tTable("startDate")}</Label>
          <Input
            id="audit-start-date"
            type="date"
            value={startDate ?? ""}
            onChange={(event) => onStartDateChange(event.target.value || undefined)}
            disabled={isFetching}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="audit-end-date">{tTable("endDate")}</Label>
          <Input
            id="audit-end-date"
            type="date"
            value={endDate ?? ""}
            onChange={(event) => onEndDateChange(event.target.value || undefined)}
            disabled={isFetching}
          />
        </div>
      </div>
    </section>
  );
}
