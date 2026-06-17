import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { InventoryPage } from "@/features/inventory/pages/InventoryPage";

function InventoryPageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <Spinner size="lg" label="Carregando estoque" />
    </div>
  );
}

export default function InventoryRoutePage() {
  return (
    <Suspense fallback={<InventoryPageFallback />}>
      <InventoryPage />
    </Suspense>
  );
}
