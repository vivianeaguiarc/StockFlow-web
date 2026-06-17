import { Suspense } from "react";

import { Spinner } from "@/components/ui";
import { CategoriesPage } from "@/features/categories/pages/CategoriesPage";

function CategoriesPageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <Spinner size="lg" label="Carregando categorias" />
    </div>
  );
}

export default function CategoriesRoutePage() {
  return (
    <Suspense fallback={<CategoriesPageFallback />}>
      <CategoriesPage />
    </Suspense>
  );
}
