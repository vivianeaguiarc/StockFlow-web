import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { AuditPage } from "@/features/audit/pages/AuditPage";

function AuditPageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <Spinner size="lg" label="Carregando auditoria" />
    </div>
  );
}

export default function AuditRoutePage() {
  return (
    <Suspense fallback={<AuditPageFallback />}>
      <AuditPage />
    </Suspense>
  );
}
