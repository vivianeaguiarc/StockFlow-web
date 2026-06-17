import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { AuditPage } from "@/features/audit/pages/AuditPage";
import { PermissionGuard } from "@/features/auth/components/PermissionGuard";

function AuditPageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <Spinner size="lg" label="Carregando auditoria" />
    </div>
  );
}

export default function AuditRoutePage() {
  return (
    <PermissionGuard permission="audit:view">
      <Suspense fallback={<AuditPageFallback />}>
        <AuditPage />
      </Suspense>
    </PermissionGuard>
  );
}
