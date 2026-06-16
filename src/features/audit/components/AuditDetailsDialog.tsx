"use client";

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
  getAuditActionLabel,
  getAuditEntitySummary,
  getAuditUserLabel,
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
  const handleClose = () => onOpenChange(false);

  if (!log) return null;

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalOverlay onClose={handleClose} />
      <ModalContent className="max-w-2xl" onClose={handleClose}>
        <ModalHeader>
          <ModalTitle>Detalhes da auditoria</ModalTitle>
          <ModalDescription>
            Registro {log.id} — informações técnicas para rastreabilidade e conformidade.
          </ModalDescription>
        </ModalHeader>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={getAuditActionBadgeVariant(log.action)} dot>
              {getAuditActionLabel(log.action)}
            </Badge>
            <Badge variant="outline">{getAuditEntitySummary(log)}</Badge>
          </div>

          <dl className="flex flex-col gap-4 rounded-xl border border-border/80 bg-muted/20 p-4">
            <DetailRow label="Data/hora">
              <time dateTime={log.createdAt}>{formatAuditDateTime(log.createdAt)}</time>
            </DetailRow>
            <DetailRow label="Entidade afetada">{getAuditEntitySummary(log)}</DetailRow>
            <DetailRow label="Usuário">{getAuditUserLabel(log)}</DetailRow>
            {log.userId ? <DetailRow label="ID usuário">{log.userId}</DetailRow> : null}
            {log.companyId ? <DetailRow label="Empresa">{log.companyId}</DetailRow> : null}
            {log.ipAddress ? <DetailRow label="Endereço IP">{log.ipAddress}</DetailRow> : null}
            {log.userAgent ? (
              <DetailRow label="User agent">
                <span className="break-all text-muted-foreground">{log.userAgent}</span>
              </DetailRow>
            ) : null}
          </dl>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-foreground">Metadados</p>
            <pre className="max-h-64 overflow-auto rounded-lg border border-border bg-card p-4 text-xs leading-relaxed text-muted-foreground">
              {formatAuditMetadata(log.metadata)}
            </pre>
          </div>
        </div>
      </ModalContent>
    </Modal>
  );
}
