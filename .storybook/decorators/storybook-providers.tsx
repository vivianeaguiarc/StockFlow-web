import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

import { TenantProvider } from "@/features/tenant/context/tenant-provider";
import messages from "@/i18n/messages/pt-BR.json";
import { DemoRoleProvider } from "@/providers/demo-role-provider";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: Number.POSITIVE_INFINITY,
    },
    mutations: {
      retry: false,
    },
  },
});

type StorybookProvidersProps = {
  children: ReactNode;
};

export function StorybookProviders({ children }: StorybookProvidersProps) {
  return (
    <NextIntlClientProvider locale="pt-BR" messages={messages}>
      <QueryClientProvider client={queryClient}>
        <DemoRoleProvider>
          <TenantProvider>{children}</TenantProvider>
        </DemoRoleProvider>
      </QueryClientProvider>
    </NextIntlClientProvider>
  );
}
