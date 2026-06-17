import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { NotificationsPage } from "@/features/notifications/pages/NotificationsPage";

function NotificationsPageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <Spinner size="lg" label="Carregando notificações" />
    </div>
  );
}

export default function NotificationsRoutePage() {
  return (
    <Suspense fallback={<NotificationsPageFallback />}>
      <NotificationsPage />
    </Suspense>
  );
}
