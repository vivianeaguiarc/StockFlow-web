"use client";

import { QueryClient, type QueryClientConfig, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { useState } from "react";

import { ReactQueryDevtools } from "@/providers/react-query-devtools";

const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      // tempo padrão para considerar dado “fresh” (evita refetch desnecessário)
      staleTime: 1000 * 60 * 5,
      // Retry controlado: evita loops agressivos em 401/404
      retry: (failureCount, error: unknown) => {
        const maybeError = error as { statusCode?: number } | undefined;
        const statusCode =
          typeof maybeError?.statusCode === "number" ? maybeError.statusCode : undefined;
        if (statusCode === 401 || statusCode === 404) return false;
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
    },
  },
};

/**
 * Provider do React Query:
 * - cria e mantém um QueryClient único
 * - configura staleTime e retry
 * - injeta Devtools apenas no desenvolvimento
 */
export function ReactQueryProvider({ children }: PropsWithChildren) {
  const [queryClient] = useState(() => new QueryClient(queryClientConfig));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" ? (
        <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
      ) : null}
    </QueryClientProvider>
  );
}
