import { QueryClient, type QueryClientConfig, QueryClientProvider } from "@tanstack/react-query";
import { render, type RenderOptions } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { PropsWithChildren, ReactElement } from "react";
import { vi } from "vitest";

import messages from "@/i18n/messages/pt-BR.json";
import type { AuthContextValue } from "@/providers/auth-provider";
import { ThemeProvider } from "@/providers/theme-provider";

type TestQueryClientOptions = {
  config?: QueryClientConfig;
};

export function createTestQueryClient(options: TestQueryClientOptions = {}) {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
    ...options.config,
  });
}

type AllProvidersProps = PropsWithChildren<{
  queryClient?: QueryClient;
  withTheme?: boolean;
}>;

export function AllProviders({
  children,
  queryClient = createTestQueryClient(),
  withTheme = true,
}: AllProvidersProps) {
  const content = (
    <NextIntlClientProvider locale="pt-BR" messages={messages}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </NextIntlClientProvider>
  );

  if (withTheme) {
    return <ThemeProvider>{content}</ThemeProvider>;
  }

  return content;
}

type CustomRenderOptions = Omit<RenderOptions, "wrapper"> & {
  queryClient?: QueryClient;
  withTheme?: boolean;
};

export function renderWithProviders(ui: ReactElement, options: CustomRenderOptions = {}) {
  const { queryClient = createTestQueryClient(), withTheme = true, ...renderOptions } = options;

  function Wrapper({ children }: PropsWithChildren) {
    return (
      <AllProviders queryClient={queryClient} withTheme={withTheme}>
        {children}
      </AllProviders>
    );
  }

  return {
    queryClient,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
}

export function createMockAuthContextValue(
  overrides: Partial<AuthContextValue> = {},
): AuthContextValue {
  return {
    user: null,
    isInitializing: false,
    isDemoMode: false,
    tokens: null,
    login: vi.fn(),
    enterDemoMode: vi.fn(),
    logout: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

export * from "@testing-library/react";
