import { createElement, type ReactNode } from "react";
import { vi } from "vitest";

export const mockRouterReplace = vi.fn();
export const mockRouterPush = vi.fn();

export function createI18nRoutingMocks() {
  mockRouterReplace.mockReset();
  mockRouterPush.mockReset();

  return {
    Link: ({
      children,
      href,
      ...props
    }: {
      children: ReactNode;
      href: string;
      [key: string]: unknown;
    }) => createElement("a", { href, ...props }, children),
    redirect: vi.fn(),
    useRouter: () => ({
      replace: mockRouterReplace,
      push: mockRouterPush,
      prefetch: vi.fn(),
      back: vi.fn(),
      forward: vi.fn(),
      refresh: vi.fn(),
    }),
    usePathname: () => "/dashboard",
    getPathname: vi.fn(),
    routing: {},
  };
}
