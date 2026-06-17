"use client";

import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";

import {
  Badge,
  Modal,
  ModalContent,
  ModalDescription,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
} from "@/components/ui";
import type { AuditLog } from "@/features/audit/types/audit";
import {
  formatAuditDateTime,
  formatAuditMetadata,
  getAuditActionBadgeVariant,
} from "@/features/audit/utils/audit-format";

export type AuditDetailsDialogProps = {
  log: AuditLog | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm text-foreground">{children}</dd>
    </div>
  );
}

export function AuditDetailsDialog({ log, open, onOpenChange }: AuditDetailsDialogProps) {
  const t = useTranslations("audit");
  const tTable = useTranslations("common.table");
  const locale = useLocale();
  const handleClose = () => onOpenChange(false);

  if (!log) return null;

  const entityLabel = t(`entities.${log.entity}`);
  const entitySummary = log.entityId
    ? t("entitySummary", { entity: entityLabel, id: log.entityId })
    : entityLabel;

  const userLabel = log.userName?.trim()
    ? log.userName.trim()
    : log.userId
      ? t("userId", { id: log.userId })
      : t("userFallback");

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalOverlay onClose={handleClose} />
      <ModalContent className="max-w-2xl" onClose={handleClose}>
        <ModalHeader>
          <ModalTitle>{t("detailsTitle")}</ModalTitle>
          <ModalDescription>{t("detailsDescription", { id: log.id })}</ModalDescription>
        </ModalHeader>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={getAuditActionBadgeVariant(log.action)} dot>
              {t(`actions.${log.action}`)}
            </Badge>
            <Badge variant="outline">{entitySummary}</Badge>
          </div>

          <dl className="flex flex-col gap-4 rounded-xl border border-border/80 bg-muted/20 p-4">
            <DetailRow label={t("detailsDateTime")}>
              <time dateTime={log.createdAt}>{formatAuditDateTime(log.createdAt, locale)}</time>
            </DetailRow>
            <DetailRow label={t("detailsAffectedEntity")}>{entitySummary}</DetailRow>
            <DetailRow label={tTable("user")}>{userLabel}</DetailRow>
            {log.userId ? <DetailRow label={t("detailsUserId")}>{log.userId}</DetailRow> : null}
            {log.companyId ? (
              <DetailRow label={t("detailsCompany")}>{log.companyId}</DetailRow>
            ) : null}
            {log.ipAddress ? <DetailRow label={t("detailsIp")}>{log.ipAddress}</DetailRow> : null}
            {log.userAgent ? (
              <DetailRow label={t("detailsUserAgent")}>
                <span className="break-all text-muted-foreground">{log.userAgent}</span>
              </DetailRow>
            ) : null}
          </dl>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-foreground">{t("detailsMetadata")}</p>
            <pre className="max-h-64 overflow-auto rounded-lg border border-border bg-card p-4 text-xs leading-relaxed text-muted-foreground">
              {formatAuditMetadata(log.metadata, t("noMetadata"))}
            </pre>
          </div>
        </div>
      </ModalContent>
    </Modal>
  );
}
