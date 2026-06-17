import type { ReactNode } from "react";

import { PrivateLayoutClient } from "@/components/layout/PrivateLayoutClient";
import { AuthGuard } from "@/features/auth/components/AuthGuard";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <PrivateLayoutClient>{children}</PrivateLayoutClient>
    </AuthGuard>
  );
}
