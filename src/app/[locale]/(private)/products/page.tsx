import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { ProductsPage } from "@/features/products/pages/ProductsPage";

function ProductsPageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <Spinner size="lg" label="Carregando produtos" />
    </div>
  );
}

export default function ProductsRoutePage() {
  return (
    <Suspense fallback={<ProductsPageFallback />}>
      <ProductsPage />
    </Suspense>
  );
}
